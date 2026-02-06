#!/bin/sh
# Only build if frontend/ has changes. Use as Vercel "Ignored Build Step" command.
# Set in Vercel: Project Settings > General > Ignored Build Step
# Command: ./frontend/scripts/vercel-build.sh   (or: bash frontend/scripts/vercel-build.sh)

# Exit 1 = run build, Exit 0 = skip build
if [ -z "$VERCEL_GIT_PREVIOUS_SHA" ] || [ -z "$VERCEL_GIT_COMMIT_SHA" ]; then
  exit 1  # No previous commit (first deploy) -> always build
fi
if git diff --name-only "$VERCEL_GIT_PREVIOUS_SHA" "$VERCEL_GIT_COMMIT_SHA" 2>/dev/null | grep -qE '^frontend/'; then
  exit 1  # Frontend changed -> build
fi
exit 0  # Frontend unchanged -> skip
