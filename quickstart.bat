@echo off
REM Quick start script for development (Windows)

echo 🤖 i-am-a-robot - Quick Start
echo ==============================

REM Check if Node.js is installed
where /q node
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

echo ✓ Node.js found: 
node --version
echo ✓ npm found: 
npm --version

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    exit /b 1
)
echo ✓ Dependencies installed

REM Build
echo.
echo 🔨 Building package...
call npm run build

if errorlevel 1 (
    echo ❌ Build failed
    exit /b 1
)
echo ✓ Build successful

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Review the component: src/RobotCaptcha.tsx
echo 2. Check the demo: example/Demo.tsx
echo 3. Read the docs: README.md
echo 4. Publish to npm: See NPM_PUBLISHING.md
echo.
echo Available commands:
echo   npm run dev     - Watch mode for development
echo   npm run build   - Build for production
echo   npm publish     - Publish to npm registry
