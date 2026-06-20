#!/usr/bin/env bash
# Polybar module: shows level, streak, and today's goal %. Reuses the app's own
# stat logic via the progress store so the numbers always match the dashboard.
read -r lvl streak pct < <(node -e '
try {
  const s = require(process.env.HOME + "/Documents/adhyapak/server/progress-store");
  const ci = require(process.env.HOME + "/Documents/adhyapak/server/content-index");
  const d = s.dashboard(ci.loadManifest());
  process.stdout.write(d.level.level + " " + d.streak + " " + d.goal_pct);
} catch (e) { process.stdout.write("? ? ?"); }
' 2>/dev/null)
[ -z "$lvl" ] && { echo "📚 –"; exit 0; }

# tiny goal indicator: bright ● when today's goal isn't met, muted ✓ when it is
mark=''
case "$pct" in
  ''|*[!0-9]*) ;;                                   # non-numeric → no mark
  *) if [ "$pct" -ge 100 ]; then mark='%{F#767676} ✓%{F-}'; else mark='%{F#cdcdcd} ●%{F-}'; fi ;;
esac
printf '📚 L%s  %s🔥  %s%%%s\n' "$lvl" "$streak" "$pct" "$mark"
