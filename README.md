# 🔒 PRIVATE CHAT v2.1

Secure real-time private chat with **AES-GCM encryption**, unique name enforcement, modern **liquid glass UI**, Node.js backend, and a built-in **Admin Panel**.

---

## ✨ What’s Fixed / New (v2.1)

### Join & Reliability
- Join flow fully fixed and made robust (try/catch everywhere)
- Name uniqueness check no longer blocks new rooms
- Double-join prevented
- Same name cannot be used by two online users in one room
- Join button + name/token fields lock after successful join

### Admin Panel (NEW)
1. Enter any name + token **`admin`**
2. Enter password **`admin`**
3. View:
   - Total rooms (tokens) created
   - Total online users
   - Full list of every room token + locked status + online count + message count
4. Actions:
   - Delete individual rooms
   - **Clear All Chat Data** (wipes every room)

### UI – Modern Liquid Glass
- Soft floating gradient orbs
- High-quality frosted glass container
- Cyan ↔ purple interactive color palette
- Smooth message animations
- Better mobile responsiveness

### Backend
- Express + Helmet + rate limiting + CORS
- `/api/health` endpoint

---

## 🚀 Features

- End-to-end AES-GCM encryption
- Private token rooms (no account needed)
- Optional password-locked rooms
- Real-time messaging (Firebase Realtime Database)
- Online count + typing indicator
- Emoji bar
- Auto-delete after 24 hours
- Admin dashboard

---

## 📂 Structure

```text
PRIVATE-CHAT/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   └── lock.png
└── README.md
```

---

## 🛠 Run

```bash
cd private-chat-fixed
npm install
npm start
```

Open → http://localhost:3000

---

## 🛡 Admin Access

| Field    | Value   |
|----------|---------|
| Token    | `admin` |
| Password | `admin` |

---

## 🔐 Firebase

The included Firebase config works out of the box.  
For production, create your own project and replace the config inside `public/index.html`.

---

## 👨‍💻 Developer

**Sayan Mahalanabish**

- GitHub: https://github.com/sayan08880
- Portfolio: https://sayan08880.github.io/PORTFOLIO/

---

MIT License
