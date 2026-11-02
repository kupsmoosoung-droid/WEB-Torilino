@echo off
title Push Proyek Sanggar Torilino ke GitHub (kupsmoosoung-droid)
set "PATH=%USERPROFILE%\AppData\Local\Programs\MinGit\cmd;%PATH%"
cd /d "%~dp0"

echo ==============================================================
echo       MENGUNGGAH PROYEK SANGGAR SENI TORILINO KE GITHUB
echo ==============================================================
echo.
echo Repositori Target:
echo https://github.com/kupsmoosoung-droid/WEB-Torilino.git
echo.

echo [1/4] Memeriksa pembaruan data dari Panel Admin di Downloads...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sinkronkan_data.ps1"

echo.
echo [2/4] Menyiapkan remote origin dan identitas akun...
git config user.name "kupsmoosoung-droid"
git config user.email "kupsmoosoung@gmail.com"
git remote remove origin 2>nul
git remote add origin https://github.com/kupsmoosoung-droid/WEB-Torilino.git

echo.
echo [3/4] Memeriksa file dan cabang main...
git branch -M main
git add .
git commit -m "Update Konten Website Resmi Sanggar Seni Torilino Sigi" 2>nul

echo.
echo [4/4] Mengunggah (Push) file ke GitHub...
echo.
echo (Jika muncul jendela autentikasi GitHub, klik 'Sign in with your browser')
echo.
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==============================================================
    echo [BERHASIL] Proyek Sanggar Seni Torilino sukses di-push ke GitHub!
    echo Alamat Repositori: https://github.com/kupsmoosoung-droid/WEB-Torilino
    echo Situs online web-torilino.vercel.app otomatis ter-update untuk semua orang!
    echo ==============================================================
) else (
    echo ==============================================================
    echo [PERHATIAN] Gagal mengunggah. Pastikan koneksi internet stabil.
    echo ==============================================================
)
echo.
pause