#!/usr/bin/env bash
# Wires adhyapak into i3 + polybar. Idempotent. Makes timestamped backups.
# Run it yourself:  ~/Documents/adhyapak/integration/install.sh
# Revert anytime:   ~/Documents/adhyapak/integration/uninstall.sh
set -euo pipefail
CFG="$HOME/.config"
TS=$(date +%Y%m%d-%H%M%S)
DIR="$HOME/Documents/adhyapak"
chmod +x "$DIR"/integration/*.sh "$DIR"/bin/adhyapak 2>/dev/null || true

echo "adhyapak integration installer"

# ---- rofi / app menu entry (.desktop) ----
APPS="$HOME/.local/share/applications"
mkdir -p "$APPS"
cat > "$APPS/adhyapak.desktop" <<EOF
[Desktop Entry]
Name=Adhyapak
GenericName=JEE Tutor
Comment=Study JEE — lessons, PYQs, stats, quizzes
Exec=$DIR/bin/adhyapak
Icon=accessories-dictionary
Terminal=false
Type=Application
Categories=Education;Science;
Keywords=jee;study;adhyapak;tutor;physics;chemistry;maths;
EOF
update-desktop-database "$APPS" >/dev/null 2>&1 || true
echo "• menu: added 'Adhyapak' to your app launcher (rofi -show drun / Mod+d)"

# ---- polybar ----
PB="$CFG/polybar/config.ini"
if [ -f "$PB" ]; then
  if grep -q '\[module/adhyapak\]' "$PB"; then
    echo "• polybar: module already present, skipping"
  else
    cp "$PB" "$PB.bak.adhyapak.$TS"; echo "• polybar: backed up → $PB.bak.adhyapak.$TS"
    sed -i 's/^modules-right = /modules-right = adhyapak sep /' "$PB"
    cat >> "$PB" <<'EOF'

[module/adhyapak]
type = custom/script
exec = ~/Documents/adhyapak/integration/statusbar.sh
interval = 30
label = %output%
click-left = ~/Documents/adhyapak/bin/adhyapak
format-foreground = ${colors.gold}
EOF
    echo "• polybar: added [module/adhyapak] + put it on modules-right"
  fi
else
  echo "• polybar: $PB not found, skipping"
fi

# ---- i3 ----
I3="$CFG/i3/config"
if [ -f "$I3" ]; then
  if grep -q 'adhyapak — JEE tutor' "$I3"; then
    echo "• i3: block already present, skipping"
  else
    cp "$I3" "$I3.bak.adhyapak.$TS"; echo "• i3: backed up → $I3.bak.adhyapak.$TS"
    cat >> "$I3" <<'EOF'

## adhyapak — JEE tutor (added by installer; delete this block to revert)
bindsym $mod+Shift+a exec --no-startup-id ~/Documents/adhyapak/bin/adhyapak
exec_always --no-startup-id ~/Documents/adhyapak/integration/reminder-loop.sh
EOF
    echo "• i3: added Mod+Shift+a launcher + study-reminder loop"
  fi
  if command -v i3 >/dev/null && i3 -C -c "$I3" >/dev/null 2>&1; then
    echo "• i3: config validates OK"
  else
    echo "• i3: WARNING — validate with 'i3 -C -c $I3' before reloading"
  fi
else
  echo "• i3: $I3 not found, skipping"
fi

echo
echo "Done. Apply it now with:  Mod+Shift+r   (restarts i3 → loads keybind + reminder + bar)"
echo "If the polybar module doesn't appear, relaunch polybar (e.g. ~/.config/polybar/launch.sh)."
