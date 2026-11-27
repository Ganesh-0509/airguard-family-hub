#!/usr/bin/env python3
"""
Google Drive Upload Script for AirGuard Demo Video
Uploads the demo video and provides a shareable link
"""

import os
import sys
import webbrowser
import subprocess

VIDEO_PATH = r"C:\challenge 6\airguard-family-hub\demo-videos\airguard-demo.webm"
VIDEO_NAME = "airguard-demo.webm"

def get_file_size(filepath):
    """Get file size in MB"""
    size_bytes = os.path.getsize(filepath)
    size_mb = size_bytes / (1024 * 1024)
    return round(size_mb, 2)

def copy_to_clipboard(text):
    """Copy text to clipboard (Windows)"""
    try:
        subprocess.run(['clip'], input=text.encode('utf-16le'), check=True)
        return True
    except:
        return False

def main():
    print("=" * 60)
    print("  GOOGLE DRIVE UPLOAD - AirGuard Demo Video")
    print("=" * 60)
    print()

    # Check if file exists
    if not os.path.exists(VIDEO_PATH):
        print(f"❌ Error: Video file not found at:")
        print(f"   {VIDEO_PATH}")
        return 1

    file_size = get_file_size(VIDEO_PATH)

    print(f"📹 Video Information:")
    print(f"   File: {VIDEO_NAME}")
    print(f"   Size: {file_size} MB")
    print(f"   Location: {VIDEO_PATH}")
    print()

    # Copy path to clipboard
    if copy_to_clipboard(VIDEO_PATH):
        print("✅ File path copied to clipboard!")

    print()
    print("🌐 Opening Google Drive in your browser...")
    print()

    # Open Google Drive
    webbrowser.open("https://drive.google.com/drive/my-drive")

    print("📋 INSTRUCTIONS:")
    print()
    print("  1. In Google Drive (browser):")
    print("     • Click 'New' button (top-left)")
    print("     • Select 'File upload'")
    print("     • Press Ctrl+V to paste file path")
    print("     • Or browse to the demo-videos folder")
    print()
    print("  2. After upload completes:")
    print("     • Right-click on 'airguard-demo.webm'")
    print("     • Select 'Share'")
    print("     • Change to 'Anyone with the link'")
    print("     • Click 'Copy link'")
    print()
    print("  3. Paste the link in your hackathon submission!")
    print()
    print("=" * 60)
    print()
    print("🎯 Alternative: Drag & Drop Method")
    print("   Opening file explorer to video location...")

    # Open File Explorer to video location
    folder_path = os.path.dirname(VIDEO_PATH)
    subprocess.Popen(f'explorer "{folder_path}"')

    print("   • Drag 'airguard-demo.webm' to Google Drive tab")
    print("   • Follow steps 2-3 above")
    print()
    print("=" * 60)
    print()
    print("✅ Ready to upload! Good luck with your submission! 🚀")
    print()

    return 0

if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\n\n⚠️  Upload cancelled by user.")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        sys.exit(1)
