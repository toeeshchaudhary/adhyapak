#!/usr/bin/env bash
# Removes the adhyapak i3 + polybar integration (leaves your other config untouched).
set -euo pipefail
CFG="$HOME/.config"

# stop the reminder loop if running
pkill -f "adhyapak/integration/reminder-loop.sh" 2>/dev/null || true
rm -f /tmp/adhyapak-reminder.lock /tmp/adhyapak-reminder.last

# remove the app-menu entry
rm -f "$HOME/.local/share/applications/adhyapak.desktop"
update-desktop-database "$HOME/.local/share/applications" >/dev/null 2>&1 || true
echo "• menu: removed Adhyapak launcher entry"

# i3: drop the adhyapak block
I3="$CFG/i3/config"
if [ -f "$I3" ] && grep -q 'adhyapak — JEE tutor' "$I3"; then
  cp "$I3" "$I3.bak.preuninstall.$(date +%Y%m%d-%H%M%S)"
  # delete from the marker line to end of its 3-line block
  sed -i '/## adhyapak — JEE tutor/,/reminder-loop.sh/d' "$I3"
  echo "• i3: removed adhyapak block"
fi

# polybar: drop the module + remove from modules-right
PB="$CFG/polybar/config.ini"
if [ -f "$PB" ] && grep -q '\[module/adhyapak\]' "$PB"; then
  cp "$PB" "$PB.bak.preuninstall.$(date +%Y%m%d-%H%M%S)"
  sed -i 's/^modules-right = adhyapak sep /modules-right = /' "$PB"
  # delete the [module/adhyapak] block (until next blank line / next [section])
  sed -i '/^\[module\/adhyapak\]/,/^$/d' "$PB"
  echo "• polybar: removed adhyapak module"
fi
echo "Done. Mod+Shift+r to reload i3; relaunch polybar to refresh the bar."
