@echo off
cls

echo ===============================================
echo    scoreBillar - Iniciar Desarrollo
echo ===============================================
echo.

REM Verificar Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js no esta instalado
    echo.
    echo Descarga Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js encontrado
node --version
echo.

REM Verificar package.json
if not exist "package.json" (
    echo ERROR: No se encuentra package.json
    echo Ejecuta este archivo desde la carpeta del proyecto
    echo.
    pause
    exit /b 1
)

REM Instalar dependencias
if not exist "node_modules\" (
    echo Instalando dependencias...
    echo Esto puede tardar unos minutos...
    echo.
    call npm install
    if errorlevel 1 (
        echo ERROR al instalar dependencias
        pause
        exit /b 1
    )
    echo.
    echo Dependencias instaladas correctamente
    echo.
) else (
    echo Dependencias ya instaladas
    echo.
)

echo ===============================================
echo.
echo Iniciando scoreBillar en modo desarrollo...
echo.
echo Frontend: http://localhost:3000
echo.
echo NO CIERRES ESTA VENTANA
echo Presiona Ctrl+C para detener
echo.
echo ===============================================
echo.

npm run dev

pause
