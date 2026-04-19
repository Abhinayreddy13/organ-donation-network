# 🫀 Organ Donation Network (Blockchain + MERN Stack)

## 🚀 Overview

A full-stack decentralized platform that enables secure, transparent, and efficient organ donation and transplantation management. This system leverages **Blockchain technology** to ensure trust, **Node.js backend** for APIs, and a **React frontend** for an intuitive user experience.

---

## 🎯 Problem Statement

Organ donation systems suffer from:

* Lack of transparency
* Data tampering risks
* Delayed matching processes
* Trust issues between hospitals, donors, and recipients

---

## 💡 Solution

This platform solves these issues by:

* Using **Blockchain** for immutable donor/recipient records
* Providing **real-time matching**
* Enabling **hospital verification workflows**
* Ensuring **secure authentication and data integrity**

---

## 🏗️ Tech Stack

### 🔹 Frontend

* React.js
* Context API
* CSS

### 🔹 Backend

* Node.js
* Express.js

### 🔹 Blockchain

* Smart Contracts (Hardhat)
* TypeScript

### 🔹 Others

* REST APIs
* JSON-based data handling

---

## ✨ Features

### 👤 Donor Module

* Register as donor
* View donation status
* Secure identity handling

### 🏥 Hospital Module

* Verify donors
* Manage transplant requests
* Track organ availability

### 🧑‍⚕️ Recipient Module

* Register for organ requirement
* Track matching status

### 🔐 Security Features

* Blockchain-based data storage
* Immutable records
* Transparent verification system

---

## 📂 Project Structure

```
organ-donation-network/
│
├── backend/           # Node.js backend
├── frontend/          # React frontend
├── contracts/         # Smart contracts
├── scripts/           # Blockchain scripts
├── test/              # Contract tests
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Abhinayreddy13/organ-donation-network.git
cd organ-donation-network
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm start
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

### 4️⃣ Blockchain Setup

```bash
npx hardhat compile
npx hardhat run scripts/deploy.js
```

---

## 🔑 Environment Variables

Create a `.env` file in backend:

```
PORT=5000
MONGO_URI=your_database_url
PRIVATE_KEY=your_wallet_private_key
```

---

## 📸 Screens (Optional)

* Landing Page
* Dashboard Views
* Hospital Verification Panel

---

## 🚀 Future Enhancements

* AI-based organ matching
* Real-time notifications
* Mobile app version
* Integration with government databases

---

## 📈 Impact

* Improves trust in organ donation systems
* Reduces fraud and illegal organ trade
* Speeds up transplant process

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Abhinay Reddy**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
