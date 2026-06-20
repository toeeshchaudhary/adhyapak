#!/usr/bin/env bash
# Unzip the NCERT archives and extract plain text from every PDF for authoring reference.
# Output:
#   source/ncert/<book>/<chapter>.pdf   (unzipped PDFs)
#   source/ncert-text/<book>/<chapter>.txt  (pdftotext output)
# Book codes: k=class11 l=class12 | ph=physics ch=chemistry mh=maths | e=english | digit=part
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/source"
OUT="$SRC/ncert-text"
RAW="$SRC/ncert"
mkdir -p "$OUT" "$RAW"

declare -A NAME=(
  [keph1dd]="class11-physics-part1" [keph2dd]="class11-physics-part2"
  [kech1dd]="class11-chemistry-part1" [kech2dd]="class11-chemistry-part2"
  [kemh1dd]="class11-maths"
  [leph1dd]="class12-physics-part1" [leph2dd]="class12-physics-part2"
  [lech1dd]="class12-chemistry-part1" [lech2dd]="class12-chemistry-part2"
  [lemh1dd]="class12-maths-part1" [lemh2dd]="class12-maths-part2"
)

for z in "$SRC"/*.zip; do
  base="$(basename "$z" .zip)"
  book="${NAME[$base]:-$base}"
  echo ">> $base -> $book"
  mkdir -p "$RAW/$book" "$OUT/$book"
  unzip -o -q "$z" -d "$RAW/$book"
  for pdf in "$RAW/$book"/*.pdf; do
    [ -e "$pdf" ] || continue
    txt="$OUT/$book/$(basename "$pdf" .pdf).txt"
    pdftotext -layout "$pdf" "$txt" 2>/dev/null || pdftotext "$pdf" "$txt" 2>/dev/null || true
  done
done
echo "DONE: text in $OUT"
find "$OUT" -name '*.txt' | wc -l
