@echo off
cd /d "%~dp0"
set MSHD_CNEB_SIZE=100
set MSHD_INTERVAL=60
where py >nul 2>nul
if %errorlevel%==0 (
    py -3 scripts\cneb_connector.py
) else (
    python scripts\cneb_connector.py
)
