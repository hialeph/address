@echo off
echo 카카오 주소 검색 프로그램 로컬 서버 시작...
echo.

REM Python이 설치되어 있는지 확인
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Python을 사용하여 서버를 시작합니다.
    python server.py
) else (
    echo Python이 설치되어 있지 않습니다.
    echo.
    echo 다른 방법으로 서버를 실행하세요:
    echo 1. Node.js가 설치되어 있다면: npx http-server
    echo 2. Python 3를 설치하세요: https://www.python.org/downloads/
    echo.
    pause
)

