@echo off
title Server Lokal - Sanggar Seni Torilino
cd /d "%~dp0"
echo ==========================================================
echo        SERVER WEBSITE SANGGAR SENI TORILINO
echo ==========================================================
echo.
echo Server sedang dijalankan di alamat: http://localhost:8085/
echo.
echo Jendela ini memproses server web lokal.
echo (Biarkan jendela ini tetap terbuka selama membuka website)
echo.
start "" "http://localhost:8085/"
python -m SimpleHTTPServer 8085
pause

