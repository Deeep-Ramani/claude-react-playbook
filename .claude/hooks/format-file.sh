#!/usr/bin/env bash
# PostToolUse hook: format the file Claude just edited with Prettier.
file=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).tool_input.file_path||"")}catch{console.log("")}})')
case "$file" in
  *.ts|*.tsx|*.css|*.json|*.md)
    npx --no-install prettier --write "$file" >/dev/null 2>&1 || true ;;
esac
exit 0
