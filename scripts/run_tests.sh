#!/usr/bin/env bash
#
# Convenience script for running the Gauge + Taiko form interaction tests.
#
# Usage:
#   ./scripts/run_tests.sh                 # Run all specs headless
#   ./scripts/run_tests.sh --headed        # Run with visible browser
#   ./scripts/run_tests.sh --parallel 4    # Run 4 specs in parallel
#   ./scripts/run_tests.sh --tags smoke    # Run only smoke-tagged scenarios
#
set -euo pipefail

HEADED=false
PARALLEL=""
TAGS=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --headed)
      HEADED=true
      shift
      ;;
    --parallel)
      PARALLEL="-n $2"
      shift 2
      ;;
    --tags)
      TAGS="--tags $2"
      shift 2
      ;;
    *)
      echo "Unknown option: $1"
      echo "Usage: $0 [--headed] [--parallel N] [--tags TAG]"
      exit 1
      ;;
  esac
done

if [ "$HEADED" = true ]; then
  export HEADLESS=false
else
  export HEADLESS=true
fi

CMD="gauge run"
if [ -n "$PARALLEL" ]; then
  CMD="$CMD --parallel $PARALLEL"
fi
if [ -n "$TAGS" ]; then
  CMD="$CMD $TAGS"
fi
CMD="$CMD specs/"

echo "Running: $CMD"
exec $CMD
