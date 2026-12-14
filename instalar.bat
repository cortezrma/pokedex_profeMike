@echo off
setlocal
title Instalar la Pokedex del Profe Mike
set "DESTINO=%USERPROFILE%\PokedexProfeMike"
echo.
echo  Instalando la Pokedex del Profe Mike en:
echo  %DESTINO%
echo.
robocopy "%~dp0." "%DESTINO%" /E /XD .git .github modulos /XF instalar.bat .gitignore /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 goto fallo
if not exist "%DESTINO%\modulos" mkdir "%DESTINO%\modulos"
copy /Y "%~dp0modulos\LEEME.txt" "%DESTINO%\modulos\" >nul
if not exist "%APPDATA%\PokedexProfeMike" mkdir "%APPDATA%\PokedexProfeMike"
>"%APPDATA%\PokedexProfeMike\ruta.txt" echo %DESTINO%
powershell -NoProfile -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop')+'\Pokedex del Profe Mike.lnk'); $s.TargetPath=$env:USERPROFILE+'\PokedexProfeMike\index.html'; $s.Save()"
echo  Listo. Deje un acceso directo en tu escritorio: "Pokedex del Profe Mike".
echo  Tus modulos van en la carpeta: %DESTINO%\modulos
echo.
start "" "%DESTINO%\index.html"
timeout /t 8
exit /b 0
:fallo
echo  Algo fallo al copiar los archivos.
pause
exit /b 1
