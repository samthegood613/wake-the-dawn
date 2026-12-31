#!/bin/bash
# put a tested build on the test address: testsite.sh <tested index.html> <short note>
set -e
S=/tmp/claude-0/s/581727351229/scratchpad
D=$S/pages
R=/home/user/wake-the-dawn
if [ ! -d $D/.git ]; then
  mkdir -p $D
  git -C $D init -q -b gh-pages
  git -C $D remote add origin "$(git -C $R remote get-url origin)"
  git -C $D config user.name "$(git -C $R config user.name)"
  git -C $D config user.email "$(git -C $R config user.email)"
fi
cd $D
python3 $R/tools/small_copy.py "$1" index.html 9 | tail -1
sed -i 's|<title>Wake the Dawn</title>|<title>Wake the Dawn (test version)</title><meta name="robots" content="noindex">|' index.html
grep -c 'test version' index.html
touch .nojekyll
git add -A
git commit -qm "Test version: $2

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_011cJ4uBeCzT3NohGEtzWzBP"
git push -qu origin gh-pages
git log --oneline -1
