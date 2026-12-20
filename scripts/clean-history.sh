set -euo pipefail

NEW_EMAIL="${HISTORY_EMAIL:-Mc88.dev@gmail.com}"
NEW_NAME="${HISTORY_NAME:-520 & 88}"
REMOTE="${HISTORY_REMOTE:-origin}"
BRANCH="${HISTORY_BRANCH:-main}"
ASSUME_YES="no"
PUSH="yes"

for arg in "$@"; do
  case "$arg" in
    --yes) ASSUME_YES="yes" ;;
    --local-only) PUSH="no" ;;
    *) echo "Unknown option: $arg"; echo "Usage: bash scripts/clean-history.sh [--yes] [--local-only]"; exit 2 ;;
  esac
done

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Run this script inside your theme-hours repository."
  exit 1
fi

cd "$(git rev-parse --show-toplevel)"

if [ -n "$(git status --porcelain)" ]; then
  echo "You have uncommitted changes. Commit or stash them first."
  exit 1
fi

git fetch -q "$REMOTE" --tags --prune
git checkout -q "$BRANCH"

if [ "$(git rev-parse "$BRANCH")" != "$(git rev-parse "$REMOTE/$BRANCH")" ]; then
  echo "Your local $BRANCH is not in sync with $REMOTE/$BRANCH."
  echo "Run: git pull $REMOTE $BRANCH"
  exit 1
fi

echo
echo "Repository: $(basename "$PWD")"
echo "Branch:     $BRANCH"
echo "Commits:    $(git rev-list --all --count)"
echo
echo "Identities found in the history:"
git log --all --format='%an <%ae>%n%cn <%ce>' | sort | uniq -c | sort -rn
echo
echo "Email addresses found in the current files, other than the allowed ones:"
FOUND="$(git grep -hIEo '[A-Za-z0-9][A-Za-z0-9._%+-]*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' -- . | grep -vixF "$NEW_EMAIL" | grep -viE 'noreply\.github\.com$' | sort | uniq -c || true)"
if [ -z "$FOUND" ]; then
  echo "  none"
else
  echo "$FOUND"
  echo
  echo "Replace these with $NEW_EMAIL, commit, push, and run this script again."
  exit 1
fi
echo

if [ "$ASSUME_YES" != "yes" ]; then
  printf 'This permanently replaces the whole history of "%s" with one commit by %s <%s>.\nEvery other branch, tag and stash will be deleted too.\nType RESET to continue: ' "$BRANCH" "$NEW_NAME" "$NEW_EMAIL"
  read -r ANSWER
  if [ "$ANSWER" != "RESET" ]; then
    echo "Cancelled. Nothing was changed."
    exit 1
  fi
fi

BACKUP="$(dirname "$PWD")/$(basename "$PWD")-backup-$(date +%Y%m%d-%H%M%S).bundle"
git bundle create "$BACKUP" --all >/dev/null 2>&1
echo "Backup saved to: $BACKUP"

if [ "$PUSH" = "yes" ] && command -v gh >/dev/null 2>&1; then
  for TAG in $(gh release list --limit 200 --json tagName --jq '.[].tagName' 2>/dev/null || true); do
    gh release delete "$TAG" --yes --cleanup-tag || true
  done
fi

TEMP_BRANCH="clean-history-$$"
git checkout -q --orphan "$TEMP_BRANCH"
git add -A
GIT_AUTHOR_NAME="$NEW_NAME" GIT_AUTHOR_EMAIL="$NEW_EMAIL" GIT_COMMITTER_NAME="$NEW_NAME" GIT_COMMITTER_EMAIL="$NEW_EMAIL" git commit -q -m "Initial commit"
git branch -M "$BRANCH"
git config user.name "$NEW_NAME"
git config user.email "$NEW_EMAIL"

for OLD in $(git for-each-ref --format='%(refname:short)' refs/heads | grep -vx "$BRANCH" || true); do
  git branch -q -D "$OLD"
done
git stash clear

for TAG in $(git tag -l); do
  git tag -d "$TAG" >/dev/null
done

if [ "$PUSH" = "yes" ]; then
  git push --force "$REMOTE" "$BRANCH"

  for TAG in $(git ls-remote --tags --refs "$REMOTE" | awk '{print $2}' | sed 's|^refs/tags/||'); do
    git push -q "$REMOTE" ":refs/tags/$TAG"
  done

  for OTHER in $(git for-each-ref --format='%(refname)' "refs/remotes/$REMOTE" | sed "s|^refs/remotes/$REMOTE/||" | grep -vxE "HEAD|$BRANCH" || true); do
    git push -q "$REMOTE" ":refs/heads/$OTHER"
  done

  git branch -q --set-upstream-to="$REMOTE/$BRANCH" "$BRANCH"
fi

git reflog expire --expire=now --all
git gc -q --prune=now --aggressive

echo
echo "History now:"
if [ "$PUSH" = "yes" ]; then
  git log --all --format='%h  %an <%ae>  %s'
else
  git log "$BRANCH" --format='%h  %an <%ae>  %s'
fi
echo
if [ "$PUSH" = "yes" ]; then
  echo "Done. The remote now has a single commit."
  echo "Next: run the Build VSIX workflow again to recreate the release."
else
  echo "Done locally. Nothing was pushed."
  echo "To publish it: git push --force $REMOTE $BRANCH"
fi
echo "Keep the backup until you are happy, then delete it: $BACKUP"
