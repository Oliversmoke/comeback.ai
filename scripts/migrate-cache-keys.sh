#!/usr/bin/env bash
set -euo pipefail

# Promote Redis cache keys from v(OLD) to v(NEW) for zero-downtime deployments
# Usage: APP_VERSION=2.0.0 OLD_VERSION=1.0.0 ./scripts/migrate-cache-keys.sh

REDIS_CLI="${REDIS_CLI:-redis-cli}"
REDIS_HOST="${REDIS_HOST:-localhost}"
REDIS_PORT="${REDIS_PORT:-6379}"

OLD_VERSION="${OLD_VERSION:-}"
NEW_VERSION="${NEW_VERSION:-${APP_VERSION:-}}"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --old) OLD_VERSION="$2"; shift 2 ;;
    --new) NEW_VERSION="$2"; shift 2 ;;
    *) echo "Unknown: $1"; exit 1 ;;
  esac
done

if [[ -z "$OLD_VERSION" || -z "$NEW_VERSION" ]]; then
  echo "Usage: APP_VERSION=x OLD_VERSION=y $0"
  exit 1
fi

if [[ "$OLD_VERSION" == "$NEW_VERSION" ]]; then
  echo "Versions match — nothing to migrate."
  exit 0
fi

OLD_PREFIX="v${OLD_VERSION}:"
NEW_PREFIX="v${NEW_VERSION}:"

echo "Migrating ${OLD_PREFIX}* -> ${NEW_PREFIX}*"

keys=$("${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" --raw keys "${OLD_PREFIX}*")
[[ -z "$keys" ]] && echo "No keys found." && exit 0

count=0
while IFS= read -r key; do
  [[ -z "$key" ]] && continue
  new_key="${NEW_PREFIX}${key#${OLD_PREFIX}}"
  ttl=$("${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" ttl "$key")
  dump=$("${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" dump "$key")
  if [[ -n "$dump" ]]; then
    "${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" restore "$new_key" 0 "$dump" replace
    [[ "$ttl" -gt 0 ]] && "${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" expire "$new_key" "$ttl"
    count=$((count + 1))
  fi
done <<< "$keys"

echo "Migrated $count keys. Old keys preserved for rollback."
echo "Re-run with CLEANUP=1 to remove old keys."

if [[ "${CLEANUP:-0}" = "1" ]]; then
  echo "Removing old keys..."
  "${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" --raw keys "${OLD_PREFIX}*" | while IFS= read -r key; do
    [[ -n "$key" ]] && "${REDIS_CLI}" -h "$REDIS_HOST" -p "$REDIS_PORT" del "$key"
  done
  echo "Done."
fi
