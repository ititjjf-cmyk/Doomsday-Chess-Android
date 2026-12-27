# Build Doomsday Chess APK using only your Android phone

This project is a Vite + React web game. The Android wrapper uses Capacitor; GitHub Actions compiles the APK in the cloud, so a PC or Android Studio is not required.

## Steps

1. Create or sign in to a GitHub account in your phone browser.
2. Create a new repository named `doomsday-chess` (Private is fine).
3. Upload the **contents** of this project folder to the repository root. Make sure `.github/workflows/build-android.yml` is included. If the GitHub mobile upload screen hides dot-folders, use the browser's Desktop site mode.
4. Open the repository's **Actions** tab. Select **Build Doomsday Chess APK** and tap **Run workflow**.
5. Wait for the workflow to finish successfully. Open that run and find **Artifacts**. Download `Doomsday-Chess-APK`.
6. Extract the downloaded artifact ZIP on your phone. It contains `app-debug.apk`. Tap it to install. Android may ask you to allow installation from your browser or file manager; only allow the installer you used for this APK.

## Notes

- This creates a debug APK for personal testing, not a Play Store release.
- The game is configured for landscape orientation.
- This workflow does not publish your app publicly.
- If the build fails, open the failed GitHub Actions run and share the error log so it can be fixed.
- Do not upload API keys or secrets into the repository.
