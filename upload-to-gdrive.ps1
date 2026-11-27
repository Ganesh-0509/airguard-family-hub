# Upload to Google Drive Helper Script
# This script helps you upload the demo video to Google Drive

$videoPath = "C:\challenge 6\airguard-family-hub\demo-videos\airguard-demo.webm"
$videoSize = (Get-Item $videoPath).Length / 1MB

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  GOOGLE DRIVE UPLOAD HELPER" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Demo Video Information:" -ForegroundColor Green
Write-Host "  File: airguard-demo.webm" -ForegroundColor White
Write-Host "  Location: $videoPath" -ForegroundColor White
Write-Host "  Size: $([math]::Round($videoSize, 2)) MB" -ForegroundColor White
Write-Host ""

# Copy file path to clipboard
Set-Clipboard -Value $videoPath
Write-Host "[✓] File path copied to clipboard!" -ForegroundColor Green
Write-Host ""

# Option 1: Open Google Drive in browser
Write-Host "OPTION 1 - Upload via Browser (Recommended):" -ForegroundColor Yellow
Write-Host "  1. Opening Google Drive in your browser..." -ForegroundColor White
Start-Sleep -Seconds 2
Start-Process "https://drive.google.com/drive/my-drive"

Write-Host "  2. Click the 'New' button (top left)" -ForegroundColor White
Write-Host "  3. Select 'File upload'" -ForegroundColor White
Write-Host "  4. Paste the file path (Ctrl+V) or navigate to:" -ForegroundColor White
Write-Host "     $videoPath" -ForegroundColor Cyan
Write-Host "  5. Wait for upload to complete" -ForegroundColor White
Write-Host "  6. Right-click the file → Share → Copy link" -ForegroundColor White
Write-Host ""

# Option 2: Open File Explorer
Write-Host "OPTION 2 - Drag & Drop:" -ForegroundColor Yellow
Write-Host "  Opening File Explorer to video location..." -ForegroundColor White
Start-Sleep -Seconds 1
explorer.exe "C:\challenge 6\airguard-family-hub\demo-videos"

Write-Host "  1. Drag 'airguard-demo.webm' to Google Drive tab" -ForegroundColor White
Write-Host "  2. Wait for upload" -ForegroundColor White
Write-Host "  3. Right-click → Share → Copy link" -ForegroundColor White
Write-Host ""

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "After uploading, run: " -NoNewline -ForegroundColor Green
Write-Host "Get-Clipboard" -ForegroundColor Yellow -NoNewline
Write-Host " to see your link!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
