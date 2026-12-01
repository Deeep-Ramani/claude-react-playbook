#!/usr/bin/env bash
# PreToolUse hook: block edits to secrets and generated files.
# Claude Code passes the tool call as JSON on stdin. Exit code 2 blocks the call
# and the message on stderr is shown to Claude so it can change course.
file=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).tool_input.file_path||"")}catch{console.log("")}})')
case "$file" in
  *.env|*.env.*|*package-lock.json)
    echo "Blocked: $file is protected. Use npm commands or ask the user to change it." >&2
    exit 2 ;;
esac
exit 0
