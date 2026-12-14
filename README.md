# 🩸 BloodBond – Blood Donation Platform

**Find Blood. Save a Life.**

BloodBond is a modern blood donation platform designed to help people connect with blood donors and hospitals. It provides an accessible interface where users can explore donor information, search for blood availability, and find hospital-related information.

The project focuses on making the blood donation experience easier through a clean, responsive, and user-friendly interface.

## ✨ Features

- **Blood Search:** Search for blood based on blood group and location.
- **Donor Section:** Explore registered blood donor information.
- **Donor Registration:** Interface for becoming a blood donor.
- **Hospital Section:** Display hospital-related information.
- **Emergency Support:** Easy access to blood search functionality.
- **Statistics Dashboard:** Display information about donors, partner hospitals, and lives saved.
- **Modern UI:** Clean dark-themed design with a red healthcare-inspired color scheme.
- **Reusable Components:** Organized React components for better code maintainability.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript | Application logic and data management |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| Git & GitHub | Version control and source code hosting |

## 📁 Project Structure

```text
BloodBond/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── DonorCard.jsx
│   │   ├── DonorModal.jsx
│   │   ├── DonorSection.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── HospitalCard.jsx
│   │   ├── HospitalResults.jsx
│   │   ├── Icon.jsx
│   │   └── Stats.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run BloodBond locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd BloodBond
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## 📊 Data Management

The project uses JavaScript to manage application data.

The `src/data.js` file contains the data used by the application, while reusable React components display the information in different sections.

## 🔮 Future Improvements

- Backend integration using Node.js and Express.
- Database integration using MongoDB.
- User authentication and donor profiles.
- Real-time blood availability updates.
- Location-based donor matching.
- Admin dashboard for managing donor information.

## 🎯 Project Goal

The goal of BloodBond is to make blood donation information more accessible and encourage people to connect with donors and hospitals when blood is needed.

**Every Drop Counts. Every Life Matters. ❤️**
