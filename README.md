# Tvarit-JS ⚡

[![npm version](https://badge.fury.io/js/tvarit-js.svg)](https://www.npmjs.com/package/tvarit-js)

**Tvarit-JS** is a minimal, fast, and lightweight Node.js framework inspired by Express.js, designed for building high-performance HTTP applications with simplicity and control.

Built with a focus on **speed (Tvarit = fast 🚀)**, this framework aims to reduce unnecessary abstraction while still providing a familiar developer experience.

---

## 🚀 Why Tvarit-JS?

* **⚡ Fast & Lightweight** – Minimal overhead, optimized for performance
* **🧩 Minimal Design** – No unnecessary dependencies or bloat
* **🔄 Express-like API** – Easy to learn and migrate from Express
* **📦 Modular Utilities** – Load only what you need
* **🧠 Educational Friendly** – Understand how frameworks work internally

---

## 📦 Installation

```bash
npm install tvarit-js
```

> ⚠️ Tvarit-JS is a **pure ESM package**, so make sure your project uses `"type": "module"` in `package.json`.

---

## 👋 Hello World Example

```javascript
import tvarit from "tvarit-js";

const app = tvarit();

app.route("get", "/", (req, res) => {
  res.json({ message: "Hello from Tvarit-JS 🚀" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

---

## 📚 Core Concepts

### 🔹 Initialize Server

```javascript
const app = tvarit();
```

---

### 🔹 Middleware

```javascript
app.beforeEach((req, res, next) => {
  console.log("Request received");
  next();
});
```

---

### 🔹 Route Handling

```javascript
app.route("get", "/user", (req, res) => {
  res.json({ name: "Prathit" });
});
```

---

### 🔹 Route Middleware

```javascript
const auth = (req, res, next, handleErr) => {
  if (!req.headers.auth) {
    return handleErr({ status: 401, message: "Unauthorized" });
  }
  next();
};

app.route("get", "/profile", auth, (req, res) => {
  res.json({ user: "Authorized User" });
});
```

---

### 🔹 Params & Query

```javascript
// /user/123?active=true
app.route("get", "/user/:id", (req, res) => {
  console.log(req.params.id);   // 123
  console.log(req.query.active); // true
});
```

---

### 🔹 Sending JSON

```javascript
res.status(200).json({ success: true });
```

---

### 🔹 Sending Files

```javascript
res.sendFile("./public/file.png", "image/png");
```

---

### 🔹 Redirect

```javascript
res.redirect("/new-route");
```

---

### 🔹 Error Handling

```javascript
app.handleErr((error, req, res) => {
  if (error?.status) {
    res.status(error.status).json({ error: error.message });
  } else {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
```

---

## 🧰 Utility Functions (Optional)

Import only what you need:

```javascript
import tvarit, { parseJSON, serveStatic } from "tvarit-js";
```

### parseJSON

```javascript
app.beforeEach(parseJSON());
```

### serveStatic

```javascript
app.beforeEach(serveStatic("./public"));
```

---

## 🏗 Example Project

```javascript
import tvarit, { parseJSON } from "tvarit-js";

const app = tvarit();

app.beforeEach(parseJSON());

app.route("post", "/api/data", (req, res) => {
  const data = req.body;
  res.json({ received: data });
});

app.listen(3000);
```

---

## 📌 Versioning Strategy

* **1.x.x** → Initial development phase
* **2.x.x** → Active development (breaking changes possible)
* **3.x.x+** → Stable production-ready releases

---

## 📄 License

MIT License

Copyright (c) 2024 Cododev Technology Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...

---

## 🤝 Contributing

Contributions are welcome!
Feel free to open issues, suggest features, or submit pull requests.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---

## 🔮 Vision

Tvarit-JS aims to become a **high-performance alternative to Express.js** while staying minimal, developer-friendly, and transparent under the hood.

---

**Built with ❤️ for developers who care about performance and simplicity.**
