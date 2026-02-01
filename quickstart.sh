#!/bin/bash
# Quick start script for development

echo "🤖 i-am-a-robot - Quick Start"
echo "=============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Build
echo ""
echo "🔨 Building package..."
npm run build

if [ $? -eq 0 ]; then
    echo "✓ Build successful"
else
    echo "❌ Build failed"
    exit 1
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Review the component: src/RobotCaptcha.tsx"
echo "2. Check the demo: example/Demo.tsx"
echo "3. Read the docs: README.md"
echo "4. Publish to npm: See NPM_PUBLISHING.md"
echo ""
echo "Available commands:"
echo "  npm run dev     - Watch mode for development"
echo "  npm run build   - Build for production"
echo "  npm publish     - Publish to npm registry"
