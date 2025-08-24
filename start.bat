@echo off
chcp 65001 >nul
title Django Project Auto Launcher

echo ================================
echo   Django Project Auto Launcher
echo ================================


REM 1. 激活虚拟环境
echo Step 1: Activating virtual environment...
call .\venv\Scripts\activate.bat
if %errorlevel% neq 0 (
    echo Error: Cannot activate virtual environment!
    pause
    exit /b 1
)

REM 检查是否成功激活虚拟环境
echo %PROMPT% | findstr "(venv)" >nul
if %errorlevel% neq 0 (
    echo Warning: Virtual environment may not be activated properly.
    echo But continuing anyway...
)


REM 2. 启动Django开发服务器
echo Step 2: Starting Django development server...
echo ================================
echo Django server will start now...
echo After server starts, browser will automatically open:
echo http://127.0.0.1:8000/DV/show
echo ================================
echo.
echo Press Ctrl+C to stop the server when done.
echo.

REM 等待2秒让用户看到信息
timeout /t 2 /nobreak >nul

REM 启动Django服务器并自动打开浏览器
start "" "http://127.0.0.1:8000/DV/show"
python manage.py runserver

pause