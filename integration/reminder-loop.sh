#!/usr/bin/env bash
# Runs the study nudge every 90 min. Single-instance (safe even if i3 reloads).
exec 9>/tmp/adhyapak-reminder.lock
flock -n 9 || exit 0   # another loop already running
while true; do
  "$HOME/Documents/adhyapak/integration/reminder.sh"
  sleep 5400
done
