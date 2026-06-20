#!/usr/bin/env bash
# Study nudge: if today's goal isn't met, send a dunst notification.
# Self-throttles to once per 3h and only nags during waking hours. Safe to run often.
DIR="$HOME/Documents/adhyapak"
STATE="$DIR/progress/state.json"
PROFILE="$DIR/progress/profile.json"
command -v notify-send >/dev/null 2>&1 || exit 0

hour=$(date +%H); today=$(date +%F)
# waking hours only (10:00–22:59)
if [ "$hour" -lt 10 ] || [ "$hour" -ge 23 ]; then exit 0; fi

GOAL=$(jq -r '.daily_goal_xp // 150' "$PROFILE" 2>/dev/null)
case "$GOAL" in ''|null) GOAL=150;; esac
tx=$(jq -r --arg d "$today" '(.per_day[$d].xp) // 0' "$STATE" 2>/dev/null)
case "$tx" in ''|null) tx=0;; esac

# goal already met → no nag
if [ "$tx" -ge "$GOAL" ] 2>/dev/null; then exit 0; fi

# throttle: at most once per 3h
mark=/tmp/adhyapak-reminder.last
if [ -f "$mark" ]; then
  last=$(cat "$mark" 2>/dev/null); now=$(date +%s)
  if [ -n "$last" ] && [ $((now - last)) -lt 10800 ]; then exit 0; fi
fi
date +%s > "$mark"

remain=$((GOAL - tx))
if [ "$tx" -eq 0 ]; then
  notify-send -u normal "📚 adhyapak — study time" "Nothing logged today. Don't break the chain. Mod+Shift+a to start.  (${remain} XP for the goal)"
else
  notify-send -u normal "📚 adhyapak — almost there" "${remain} XP left for today's goal. Finish strong — Mod+Shift+a."
fi
