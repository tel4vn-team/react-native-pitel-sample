#!/bin/bash

# AirPlay Enable Script
# Run this after adding native files to Xcode

echo "🧹 Cleaning iOS build..."
cd /Users/anhquangdev/Pitel/source_code/react-native-pitel/new-architecture/ReactNativePitelDemo/ios
rm -rf build Pods Podfile.lock

echo "📦 Installing pods..."
pod install

cd ..

echo "🚀 Rebuilding app..."
npx react-native run-ios --reset-cache

echo "✅ Done! Check if AirPlay is now available in your app."
