@echo off
REM Quick Google Drive Upload Helper
REM Opens browser and file explorer for easy upload

echo ============================================================
echo   GOOGLE DRIVE UPLOAD - AirGuard Demo Video
echo ============================================================
echo.
echo Video: airguard-demo.webm (9.7 MB)
echo Location: C:\challenge 6\airguard-family-hub\demo-videos\
echo.
echo Opening Google Drive in your browser...
start https://drive.google.com/drive/my-drive
timeout /t 2 /nobreak >nul

echo Opening File Explorer to video location...
explorer "C:\challenge 6\airguard-family-hub\demo-videos"
timeout /t 1 /nobreak >nul

echo.
echo ============================================================
echo   INSTRUCTIONS:
echo ============================================================
echo.
echo 1. In Google Drive (browser):
echo    - Click 'New' button (top-left)
echo    - Select 'File upload'
echo    - Choose 'airguard-demo.webm' from File Explorer
echo.
echo    OR
echo.
echo    - Drag 'airguard-demo.webm' from File Explorer
echo    - Drop it in Google Drive tab
echo.
echo 2. After upload completes:
echo    - Right-click the file
echo    - Select 'Share'
echo    - Change to 'Anyone with the link'
echo    - Click 'Copy link'
echo.
echo 3. Paste the link in your hackathon submission!
echo.
echo ============================================================
echo.
echo Press any key to close...
pause >nul
