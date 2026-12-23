#!/bin/sh
# Sestaví web a nahraje ho na GitHub Pages (větev gh-pages).
set -eu
cd "$(dirname "$0")"
npm run build
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -r dist/. "$tmp"
touch "$tmp/.nojekyll"
git -C "$tmp" init -q -b gh-pages
git -C "$tmp" config user.name "$(git config user.name)"
git -C "$tmp" config user.email "$(git config user.email)"
git -C "$tmp" add -A
git -C "$tmp" commit -qm "Nasazení webu"
git -C "$tmp" push -qf "$(git remote get-url origin)" gh-pages
