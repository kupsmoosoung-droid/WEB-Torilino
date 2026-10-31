@echo off
title Push Proyek Sanggar Torilino ke GitHub (kupsmoosoung-droid)
set "PATH=%USERPROFILE%\AppData\Local\Programs\MinGit\cmd;%PATH%"
cd /d "C:\Users\herdi\Documents\Torilino-Web"

echo ==============================================================
echo       MENGUNGGAH PROYEK SANGGAR SENI TORILINO KE GITHUB
echo ==============================================================
echo.
echo Repositori Target:
echo https://github.com/kupsmoosoung-droid/WEB-Torilino.git
echo.
echo [1/3] Menyiapkan remote origin dan identitas akun...
git config user.name "kupsmoosoung-droid"
git config user.email "kupsmoosoung@gmail.com"
git remote remove origin 2>nul
git remote add origin https://github.com/kupsmoosoung-droid/WEB-Torilino.git

echo [2/3] Memeriksa file dan cabang main...
git branch -M main
git add .
git commit -m "Update Website Resmi Sanggar Seni Torilino Sigi" 2>nul

echo [3/3] Mengunggah (Push) file ke GitHub...
echo.
echo (Jika muncul jendela autentikasi GitHub, klik 'Sign in with your browser')
echo.
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==============================================================
    echo [BERHASIL] Proyek Sanggar Seni Torilino sukses di-push ke GitHub!
    echo Alamat Repositori: https://github.com/kupsmoosoung-droid/WEB-Torilino
    echo ==============================================================
) else (
    echo ==============================================================
    echo [PERHATIAN] Gagal mengunggah. Pastikan akun GitHub Anda memiliki
    echo izin akses ke repositori tersebut dan login telah diotorisasi.
    echo ==============================================================
)
echo.
pause
