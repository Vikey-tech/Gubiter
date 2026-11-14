@echo off
cd /d "%~dp0"
echo Starting Gubiter at http://127.0.0.1:8080
echo Keep this window open. Press Ctrl+C to stop.
go run .
if errorlevel 1 pause
