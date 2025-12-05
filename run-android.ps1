# Android Development Environment Setup and App Runner
# Navigate to project directory
Set-Location "C:\Project\ZenithTech\Nova\InstagramClone"

# Set Android environment variables
$env:ANDROID_HOME = "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
$env:PATH = "$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:ANDROID_HOME\tools;$env:ANDROID_HOME\tools\bin;" + $env:PATH

Write-Host "✅ Android Environment Configured" -ForegroundColor Green
Write-Host "📁 Working Directory: $(Get-Location)" -ForegroundColor Cyan
Write-Host "🔧 ANDROID_HOME: $env:ANDROID_HOME" -ForegroundColor Cyan

# Start ADB server
Write-Host "🚀 Starting ADB server..." -ForegroundColor Yellow
& "$env:ANDROID_HOME\platform-tools\adb.exe" start-server

# Check for devices
Write-Host "📱 Checking for connected devices..." -ForegroundColor Yellow
& "$env:ANDROID_HOME\platform-tools\adb.exe" devices

# List available AVDs
Write-Host "📋 Available Android Virtual Devices:" -ForegroundColor Yellow
& "$env:ANDROID_HOME\emulator\emulator.exe" -list-avds

Write-Host "`n🎯 Ready to run the Instagram Clone app!" -ForegroundColor Green
Write-Host "To start the emulator in another terminal:" -ForegroundColor White
Write-Host "  emulator -avd Medium_Phone_API_35" -ForegroundColor Gray
Write-Host "`nRunning the React Native app..." -ForegroundColor White

# Run the React Native app
npx react-native run-android