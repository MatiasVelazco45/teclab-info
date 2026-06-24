@echo off
title Servidor Local Teclab
echo =======================================================
echo           Servidor Local de Teclab Info
echo =======================================================
echo.
echo Se esta iniciando el servidor local...
echo.
echo Por favor, abre la siguiente direccion en tu navegador:
echo.
echo    -> http://localhost:8000
echo.
echo =======================================================
echo Presiona Ctrl+C en esta ventana para detener el servidor.
echo =======================================================
echo.
python -m http.server 8000
pause
