@echo off
title Push Website Sanggar Torilino ke GitHub
set "PATH=%USERPROFILE%\AppData\Local\Programs\MinGit\cmd;%PATH%"
cd /d "C:\Users\herdi\Documents\Torilino-Web"

echo ==============================================================
echo       PUSH PROYEK SANGGAR SENI TORILINO KE GITHUB
echo ==============================================================
echo.
echo Langkah mudah:
echo 1. Buka https://github.com/new di browser Anda.
echo 2. Beri nama repositori (misalnya: torilino-web).
echo 3. Klik tombol "Create repository".
echo 4. Salin URL repositori tersebut.
echo.
set /p REPO_URL="Tempelkan (Paste) URL Repositori GitHub di sini: "

if "%REPO_URL%"=="" (
    echo.
    echo [PERINGATAN] URL repositori tidak boleh kosong. Silakan buka kembali file ini.
    pause
    exit /b
)

echo.
echo [1/3] Menyiapkan remote origin...
git remote remove origin 2>nul
git remote add origin %REPO_URL%

echo [2/3] Memastikan semua file tercatat...
git branch -M main
git add .
git commit -m "Update Website Resmi Sanggar Seni Torilino Sigi" 2>nul

echo [3/3] Mengunggah (Push) file ke GitHub...
git push -u origin main

echo.
if %errorlevel% equ 0 (
    echo ==============================================================
    echo [BERHASIL] Proyek Sanggar Seni Torilino sukses di-push ke GitHub!
    echo ==============================================================
) else (
    echo ==============================================================
    echo [CATATAN] Jika muncul permintaan login, masukkan kredensial
    echo akun GitHub atau Personal Access Token (PAT) Anda.
    echo ==============================================================
)
echo.
pause
