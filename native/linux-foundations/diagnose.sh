#!/usr/bin/env bash
# Controlled host exercise. No privileged operations or arbitrary command evaluation.
set -u
output=''
inject=0
while getopts ':o:f' option; do
    case "$option" in
        o) output=$OPTARG ;;
        f) inject=1 ;;
        *) printf '%s\n' 'usage: diagnose.sh -o OUTPUT [-f] INPUT' >&2; exit 2 ;;
    esac
done
shift "$((OPTIND-1))"
if [[ -z $output || $# -ne 1 || ! -r $1 ]]; then exit 2; fi
input=$1
# Candidate must share the destination filesystem for the final rename.
parent=$(dirname -- "$output") || exit 3
scratch_dir=$(mktemp -d "$parent/.fieldwork-diagnostic.XXXXXX") || exit 3
cleanup(){ local status=$?; rm -rf -- "$scratch_dir"; return "$status"; }
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
if ! count=$(wc -c < "$input"); then exit 4; fi
if ((inject)); then printf '%s\n' 'injected probe failure' >&2; exit 7; fi
if ! printf 'bytes=%s\n' "$count" > "$scratch_dir/report"; then exit 5; fi
if ! mv -f -- "$scratch_dir/report" "$output"; then exit 6; fi
