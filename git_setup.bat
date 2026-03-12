@echo off
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote remove origin
git remote add origin https://github.com/Kareemmustafa1230/profile_deiyar_v2.git
git push -u origin main
