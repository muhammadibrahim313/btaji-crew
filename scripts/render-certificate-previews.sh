#!/usr/bin/env bash
set -euo pipefail

# Requires Poppler. Pass the local production folder; files are uploaded to Blob
# after review and are not bundled in the website repository.
folder="${1:?Usage: bash scripts/render-certificate-previews.sh /path/to/approved-pdfs}"
shopt -s nullglob
pdfs=("$folder"/*.pdf)
if (( ${#pdfs[@]} == 0 )); then
  echo "No PDFs found in the supplied folder" >&2
  exit 1
fi
for pdf in "${pdfs[@]}"; do
  pdftoppm -f 1 -singlefile -scale-to 2000 -jpeg -jpegopt quality=90 \
    "$pdf" "${pdf%.pdf}"
done
