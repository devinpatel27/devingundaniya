@echo off
echo Starting npm install...
cd /d "d:\xampp\htdocs\devin_gundaniya"
npm install > "d:\xampp\htdocs\devin_gundaniya\npm_install_log.txt" 2>&1
echo NPM install exit code: %ERRORLEVEL% >> "d:\xampp\htdocs\devin_gundaniya\npm_install_log.txt"
echo Done! Check npm_install_log.txt
