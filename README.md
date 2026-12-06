# FloraDesk
FloraDesk est un projet Front-End : Gestion  de plantes. &amp; Météo Agricole (FloraDesk : Plant Management &amp; Agricultural Weather)
# 🌿 FloraDesk — Plant Management & Agricultural Weather

> A modern web application for managing a plant nursery, monitoring inventory, and checking agricultural weather conditions.

![Project Status](https://img.shields.io/badge/Project-Academic%20Project-2E7D32)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON%20Server-REST%20API-5A9?logo=json)

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Objectives](#-project-objectives)
- [Features](#-features)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [API and Data Management](#-api-and-data-management)
- [Application Workflow](#-application-workflow)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 About the Project

**FloraDesk** is a front-end web application designed to simplify the daily management of a plant nursery.

Managing a nursery manually can lead to inventory errors, unexpected stock shortages, and difficulties monitoring plant information and weather conditions.

FloraDesk provides a centralized interface that allows nursery managers to manage their plant inventory, monitor stock levels, visualize important statistics, and consult weather information for different cities.

This project was developed as an individual front-end development project using HTML5, Tailwind CSS, and Vanilla JavaScript.

## 🎯 Project Objectives

The main objectives are:

- Simplify plant inventory management.
- Provide an interface for adding, editing, and deleting plants.
- Monitor stock levels and identify critical inventory.
- Display useful statistics through a dashboard.
- Make plant information easier to find using search, filters, and sorting.
- Provide weather information to support agricultural activities.
- Build a responsive and user-friendly interface.

## ✨ Features

### 🌱 Plant Inventory Management

- Display plants in an organized interface.
- Add new plants to the inventory.
- Edit existing plant information.
- Delete plants from the inventory.
- View detailed information about each plant.

### 📊 Dashboard and Statistics

- Display the total number of plant references.
- Calculate the total quantity of plants.
- Calculate the total inventory value.
- Identify plants with critical stock levels.
- Update statistics when inventory data changes.

### ⚠️ Stock Monitoring

- Identify plants that are out of stock.
- Display visual indicators for critical stock.
- Help users monitor inventory quantities.

### 🔎 Search, Filtering and Sorting

- Search plants by name.
- Filter plants by category.
- Sort inventory according to selected criteria.
- Display an appropriate message when no results are found.

### 🌦️ Agricultural Weather

- Search for weather information by city.
- Retrieve weather information from an external weather API.
- Display weather conditions and related information.
- Handle loading states and API errors.

### 📱 Responsive Interface

- Responsive layout for desktop, tablet, and mobile.
- Organized dashboard and inventory sections.
- Interactive interface designed for easier navigation.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic elements |
| Tailwind CSS v4 | Styling and responsive design |
| JavaScript (Vanilla) | Application logic and DOM manipulation |
| JSON | Plant inventory data |
| JSON Server | Local REST API for plant data |
| Fetch API | HTTP requests and data retrieval |
| Git | Version control |
| GitHub | Source code hosting and project management |
| VS Code | Development environment |

## 📂 Project Structure

```text
FloraDesk/
│
├── assets/
│   └── icons/
│
├── css/
│   ├── input.css
│   └── output.css
│
├── src/
│   └── JavaScript source files
│
├── index.html
├── plants.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

**Main files and folders:**

- `index.html`: Main HTML page of the application.
- `plants.json`: Initial plant inventory data.
- `src/`: JavaScript source code and application logic.
- `css/input.css`: Tailwind CSS input file.
- `css/output.css`: Generated CSS file.
- `assets/icons/`: Application icons.
- `package.json`: Project dependencies and development scripts.

## 🚀 Getting Started

Follow these steps to run FloraDesk locally.

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 2. Clone the Repository

```bash
git clone https://github.com/ismailmrakna-dev/FloraDesk.git
```

### 3. Navigate to the Project

```bash
cd FloraDesk
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Development Services

```bash
npm start
```

This command starts two services simultaneously:

- JSON Server on port `3000`.
- Tailwind CSS CLI in watch mode.

### 6. Open the Application

Open `index.html` using the **Live Server** extension in Visual Studio Code.

Make sure the JSON Server and Tailwind CSS processes are running while developing.

The local API is available at:

```text
http://localhost:3000/plants
```

## ⚙️ Available Scripts

The following commands are defined in `package.json`:

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm start` | Start JSON Server and Tailwind watch mode |
| `npm run server` | Start JSON Server on port 3000 |
| `npm run dev` | Run Tailwind CSS in watch mode |
| `npm run build` | Generate minified CSS for production |

To start only the JSON Server:

```bash
npm run server
```

To start only Tailwind CSS:

```bash
npm run dev
```

To generate the production CSS:

```bash
npm run build
```

## 🔌 API and Data Management

### Plant Data

The initial inventory is stored in `plants.json`.

JSON Server exposes this file as a REST API, allowing the application to retrieve and manage plant records through HTTP requests.

**Base URL:**

```text
http://localhost:3000
```

**Main endpoint:**

```text
GET     /plants
POST    /plants
GET     /plants/:id
PUT     /plants/:id
PATCH   /plants/:id
DELETE  /plants/:id
```

These endpoints support the main CRUD operations:

- **Create:** Add a plant.
- **Read:** Retrieve plant information.
- **Update:** Modify an existing plant.
- **Delete:** Remove a plant.

### Weather Data

The application uses an external weather service to retrieve weather information based on the selected city.

The weather integration is handled through JavaScript asynchronous requests using the Fetch API.

> Note: Document the exact weather provider and endpoint used in your final implementation. Do not publish private API keys or credentials in this repository.

## 🔄 Application Workflow

The general application workflow is:

1. Initialize the application.
2. Retrieve plant data from the local API.
3. Display the inventory and dashboard statistics.
4. Allow the user to manage plant records.
5. Apply search, filtering, and sorting operations.
6. Update the interface when inventory data changes.
7. Retrieve weather information when the user searches for a city.
8. Display loading, empty, and error states when necessary.

## 🔮 Future Improvements

Possible improvements for future versions:

- Add user authentication and role management.
- Implement advanced inventory reports.
- Add CSV and PDF export functionality.
- Improve weather forecasts and agricultural recommendations.
- Add persistent user preferences.
- Add automated tests.
- Deploy the application online.

## 👨‍💻 Author

**Ismail Mrakna**

Front-End Developer | Full-Stack Development Learner

- GitHub: [@ismailmrakna-dev](https://github.com/ismailmrakna-dev)
- Project Repository: [FloraDesk](https://github.com/ismailmrakna-dev/FloraDesk)
- Page Online: [GithubPages](https://github.com/ismailmrakna-dev/Portfolio](https://ismailmrakna-dev.github.io/FloraDesk/))

---

## 📄 License

This project currently declares the **ISC** license in its `package.json`.

---

<p align="center">
  🌿 <strong>FloraDesk</strong> — Making plant nursery management easier.
</p>
