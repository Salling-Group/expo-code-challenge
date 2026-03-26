# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

---

## 🚀 Get started

### 1. Install dependencies

```bash
npm install
```

### 2. Make sure you're using the correct Node version

```bash
nvm use
```

### 3. Start the app

```bash
npx expo start
```

---

## 📱 Running the app

### iOS

```bash
npx expo run:ios
```

Or press `i` in the terminal after starting Expo.

---

### Android

```bash
npx expo run:android
```

Or press `a` in the terminal after starting Expo.

---

## ⚙️ Node version

This project is configured to use:

```bash
Node 22.18.0
```

Make sure you are using the correct version:

```bash
nvm use
```

If you don’t have it installed:

```bash
nvm install 22.18.0
nvm use
```

---

## ⚠️ If you experience issues

While Node 22.18.0 should work, some native dependencies (especially iOS builds) may not fully support the latest Node versions.

If you run into build issues, switch to Node 18:

```bash
nvm install 18
nvm use 18
```

---

## 🛠 After switching Node version

If you change Node version after installing dependencies, you should reset your environment:

```bash
rm -rf node_modules
rm -rf ios
rm -f package-lock.json

npm install
npx expo prebuild --clean
npx expo run:ios
```

---

## 🌿 Git workflow (IMPORTANT)

Before starting the challenge:

```bash
git checkout main
git pull
git checkout -b your-name-code-challenge
```

👉 All your work should be done on this branch.

---

## 🧠 The Challenge

You will build a small app using data from a public API.

---

### ✅ Challenge 1: Product List

Fetch data from an api

#### Requirements:

- When navigating to "explore" tab, fetch collection of products from

```
https://fakestoreapi.com/products
```

- Display the items in a **grid list (2 items per row)**
- Each item should show:
  - Product image
  - Product title
- Apply some **basic styling** to make the UI clean and readable

---

### ✅ Challenge 2: Product Details Screen

#### Requirements:

- When tapping on an item from the list:
  Navigate to the **Details screen**
  There is already a screen called details.tsx, you may update that one.
- Show more information about the selected item

You can either:

- Pass the item from the list, OR
- Fetch it again using:

```
https://fakestoreapi.com/products/<id>
```

#### On the details screen:

- Display:
  - Product image
  - Additional details from the response.
- Apply some **basic styling**

---

### ✅ Optional/Bonus Challenge

- Making a navigation header in the detail screen where it has a back button and title as the title of the product.
- You may consider making a zustand store. And use it for storing/fetching from products endpoint.
- Basic error/loading handling when fetching from an api.

## 📚 Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TypeScript with Expo](https://docs.expo.dev/guides/typescript/)

---

## 💬 Community

- [Expo GitHub](https://github.com/expo/expo)
- [Expo Discord](https://chat.expo.dev)
