@echo off
REM TypingKarle (recovered local build) launcher.
REM ELECTRON_RUN_AS_NODE must be cleared, otherwise electron.exe behaves like plain Node
REM and fails with "Cannot find module 'electron'".
setlocal
set ELECTRON_RUN_AS_NODE=
set ELECTRON_EXE=D:\ALMS\3\.electron-41\electron.exe
set APP_DIR=%~dp0
set DATA_DIR=D:\ALMS\3\.run-data-recovered

start "" "%ELECTRON_EXE%" "%APP_DIR%." "--user-data-dir=%DATA_DIR%"

