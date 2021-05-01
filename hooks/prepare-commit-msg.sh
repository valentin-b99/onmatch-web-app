#!/bin/bash
#
# Automatically adds branch name to every commit message.
#

COMMIT_EDITMSG=$(echo $HUSKY_GIT_PARAMS | cut -f 1 -d " ")

# This way you can customize which branches should be skipped when
# prepending commit message.
if [ -z "$BRANCHES_TO_SKIP" ]; then
  BRANCHES_TO_SKIP=(master dev)
fi

BRANCH_NAME=$(git rev-parse --abbrev-ref HEAD)

# Branch name should be excluded from the prepend
BRANCH_EXCLUDED=$(printf "%s\n" "${BRANCHES_TO_SKIP[@]}" | grep -c "^$BRANCH_NAME$")

if [[ $BRANCH_EXCLUDED -eq 1 ]]; then
  echo "Will not add the feature on an excluded branch ($BRANCH_NAME)"
  exit 0
fi

IS_FEATURE=$(echo "$BRANCH_NAME" | grep -E ^feature/)

if [ -z "$IS_FEATURE" ]; then
  echo "This branch is not a feature, not adding any link to issue"
  exit 0
fi

# Get feature name (feature/SITE-1 will become SITE-1)
FEATURE_NAME=$(echo "$BRANCH_NAME" | sed 's/\(.*\)\/\(.*\)/\2/')

# A developer has already added the commit in the format FEATURE_NAME
FEATURE_IN_COMMIT=$(grep -c "$FEATURE_NAME" "$COMMIT_EDITMSG")

if [ -n "$FEATURE_NAME" ] && ! [[ $BRANCH_EXCLUDED -eq 1 ]] && ! [[ $FEATURE_IN_COMMIT -ge 1 ]]; then
  sed -i.bak -e "1s~^~$FEATURE_NAME ~" $COMMIT_EDITMSG
fi
