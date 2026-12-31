#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

cleanup() {
  if [[ -n ${tmp:-} ]]; then rm -f "$tmp"; fi
  if [[ -n ${build_dir:-} ]]; then rm -rf "$build_dir"; fi
}
tmp=''
build_dir=''
trap cleanup EXIT

# Local runs use a fresh build. CI passes the directory from its Pages build.
if [[ $# == 0 ]]; then
  build_dir=$(mktemp -d)
  output=$build_dir
  HUGO_EXPORT_ORCID=1 hugo --ignoreCache --destination "$output" --panicOnWarning
else
  output=$1
fi

shopt -s nullglob
files=("$output"/orcid/*.json)
if [[ ${#files[@]} != 1 ]]; then
  echo "No unique fresh ORCID export. Keeping the existing snapshot." >&2
  exit 1
fi
file=${files[0]}
name=${file##*/}
[[ $name =~ ^[0-9]{4}-[0-9]{4}-[0-9]{4}-[0-9]{3}[0-9X]\.json$ ]] || exit 1

target="data/orcid/$name"
mkdir -p data/orcid
tmp=$(mktemp data/orcid/.snapshot.XXXXXX)
jq -e '
  if type == "array" and length > 0 and all(.[];
    (.title | type == "string" and test("\\S")) and
    (.date | type == "string") and
    (.journal == null or (.journal | type == "string")) and
    (.doi == null or (.doi | type == "string" and test("^10[.][0-9]+/[^[:space:]]+$"))) and
    (.citation == null or (.citation.authors | type == "array" and length > 0 and all(.[]; type == "string"))) and
    (.url == null or (.url | type == "string")))
  then map({title, journal, url, date, type, putCode, doi, pmid, pmc, citation} | with_entries(select(.value != null)))
  else error("Invalid ORCID snapshot") end
' "$file" > "$tmp"
if ! cmp -s "$tmp" "$target"; then
  chmod 644 "$tmp"
  mv "$tmp" "$target"
  echo "Updated $target"
fi
