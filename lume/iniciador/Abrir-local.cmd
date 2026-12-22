@echo off
cd /d "%~dp0"
set "NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%NODE%" (
  "%NODE%" servidor.mjs --local
) else (
  node servidor.mjs --local
)
pause

