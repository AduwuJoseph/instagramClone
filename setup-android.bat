@echo off
echo Setting up Android Development Environment...

REM Set Android SDK path
set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk

REM Add Android tools to PATH
set PATH=%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\emulator;%ANDROID_HOME%\tools;%ANDROID_HOME%\tools\bin;%PATH%

echo ANDROID_HOME set to: %ANDROID_HOME%
echo Android tools added to PATH

echo Starting ADB server...
adb start-server

echo Checking for connected devices...
adb devices

echo Listing available AVDs...
emulator -list-avds

echo Environment setup complete!
echo.
echo To run the Instagram Clone app:
echo 1. Start an emulator: emulator -avd Medium_Phone_API_35
echo 2. Run the app: npx react-native run-android
echo.
pause