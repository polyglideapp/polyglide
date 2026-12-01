# Polyglide – publishing on Netlify

You need two free accounts: **Firebase** (the database and logins) and **Netlify** (the website). It takes about 15 minutes.

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com and click **Add project** (any name, you can turn Google Analytics off).
2. **Build → Authentication → Get started → Email/Password → Enable → Save.**
3. **Build → Firestore Database → Create database.** Choose **Production mode** and a region close to your users.
4. In Firestore open the **Rules** tab, delete everything, paste the whole content of `firestore.rules`, and click **Publish**.
5. **Project settings (gear icon) → Your apps → Web (`</>`)** → register an app (any name, no hosting). Firebase shows a `firebaseConfig` block.

## 2. Put the Firebase settings in the app
Open `index.html` in any text editor and find `FIREBASE_CONFIG`. Replace each `PASTE_...` value with the matching value from Firebase (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`). Save the file. (These values are meant to be public – the rules protect your data.)

## 3. Publish on Netlify
1. Go to https://app.netlify.com/drop and drag this whole folder (or the zip) onto the page.
2. Netlify gives you an address like `https://something.netlify.app`. You can rename it in **Site configuration → Change site name**.

## 4. Allow your Netlify address to log in
In Firebase: **Authentication → Settings → Authorized domains → Add domain** and add your Netlify address (without `https://`). Without this, logging in is blocked.

## 5. Try it
Create two accounts (use two browsers or one normal and one private window), send a friend request, chat, do a lesson, and check the leaderboard.

## Install on a phone
Open the Netlify address on the phone. Android/Chrome: menu → **Install app**. iPhone/Safari: Share → **Add to Home Screen**. The icon is already included.

## Good to know
- **Accounts:** people log in with an email and a password (at least 6 characters). Emails are stored only by Firebase and are never shown to other players. **Forgot password?** sends a reset email.
- **Moderation:** reports from the 🚩 buttons are saved in Firestore, collection `reports`. Open it in the Firebase console to read them. To remove someone, delete their document in `players` and their user in Authentication.
- **Cost:** the free Firebase "Spark" plan is plenty for family and friends. Check usage under **Firestore → Usage** if the app grows.
- **Safety limits:** the rules stop strangers and stop people reading other people's chats, but a determined friend could still change their own XP. For a big public launch you would move the XP rules to a server (Cloud Functions).
- **Photos:** profile pictures and banners are saved inside the player profile (shrunk to about 90 KB).
- **Data from the Claude preview:** it is not copied over. The Netlify version starts with an empty database.
