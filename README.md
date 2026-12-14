# AviAura66 • mobile web app

The static app is in docs/. No package installation or database is needed to run it. All notes, quiz data and answer keys are client-side. Use for independent learning only.

## Separate accounts

Use a dedicated browser profile with the new Gmail account. Sign up at https://github.com/signup and verify the account. Use the same Google account at https://console.firebase.google.com/ and create a new project. Choose an available unique project ID. No Google Analytics, Firestore or Authentication setup is needed.

## GitHub Pages

Create an empty repository named aviaura66 in the new account. To publish on GitHub Free, use a public repository only if you intend the source to be public. Upload the contents of this folder, keeping docs/index.html in place. In Settings → Pages select Deploy from a branch → main → /docs → Save. The Pages site is at https://YOUR-USERNAME.github.io/aviaura66/ after deployment. Keep private keys and login files out of the repository.

## Firebase Hosting

Use Firebase Hosting, not App Hosting. From this folder on a Mac with Node.js and npm, run these commands one at a time. Check the selected account and project before deployment.

    npx firebase-tools login:add
    npx firebase-tools --account YOUR-NEW-EMAIL projects:list
    npx firebase-tools --account YOUR-NEW-EMAIL deploy --only hosting --project YOUR-PROJECT-ID

Use the new email and exact newly created project ID in place of the placeholders. If the account is already logged in, skip login:add. The firebase.json file points to docs/. The CLI prints the live Hosting URL. Publishing on GitHub Pages and Firebase is independent. Updating one does not change the other.

## Installation and updates

Choose one primary HTTPS address for students. Browser storage is scoped to the origin and browser profile. No account sync is included. On iPhone, open the hosted URL in Safari and use Share → Add to Home Screen. On Android, use Chrome's install menu. Launch the installed version online once and check for Offline ready. Test an exam and a PDF download in airplane mode. Opening a local file cannot install the app.

On each release update cacheName in docs/sw.js and add any new offline files to the files array. Deploy then close old tabs to activate the new cache. Do not clear site data if you want to preserve saved progress.

## Documentation

- https://firebase.google.com/docs/hosting/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
