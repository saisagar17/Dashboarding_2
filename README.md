# 🚀 Digitalization Sprint-1 Dashboard

An interactive analytics dashboard built using **HTML, CSS, JavaScript (ES6 Modules), and Apache ECharts** to visualize Digitalization Sprint-1 innovation ideas. The dashboard provides an overview of project progress, idea distribution, team performance, and estimated business value through an intuitive dark-themed interface.

---

## 📸 Dashboard Preview

> Add a screenshot of your dashboard here.

```text
assets/dashboard-preview.png
```

```md
![Dashboard Preview](assets/dashboard-preview.png)
```

---

# ✨ Features

### 📊 KPI Dashboard

- Total Ideas
- POC Completed
- Work In Progress
- Total Estimated Value (€)
- Average Completion (%)
- Animated KPI counters

---

### 📈 Interactive Visualizations

- Status Distribution (Donut Chart)
- Ideas by Team Lead
- Idea Type Distribution
- Readiness × Customer Interest Scatter Plot

Built using:

- Apache ECharts

---

### 🔍 Smart Filtering

Filter dashboard data by:

- Team
- Status
- Idea Type

Live search across:

- Topic
- Team Lead
- Owner
- Technology

---

### 👥 Team Drill-Down

Clicking a Team Lead opens an interactive drill-down showing:

- Status Overview
- Top Topics
- Estimated Value
- Average Completion
- Estimated Value Trend

---

### 💡 Idea Type Drill-Down

Clicking an Idea Type displays:

- Ideas under that category
- Team Lead
- Status
- Completion
- Estimated Value

---

### 📤 Export

- Export filtered dashboard data to CSV.

---

## 🛠 Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript (ES6 Modules)

### Visualization

- Apache ECharts

### Data

- Local JSON Dataset

No backend or APIs are required.

---

# 📂 Project Structure

```
Dashboarding_2/
│
├── css/
│   ├── components.css
│   ├── layout.css
│   ├── responsive.css
│   ├── style.css
│   └── variables.css
│
├── data/
│   └── sprint1_clean_data.json
│
├── js/
│   ├── app.js
│   ├── chartManager.js
│   ├── config.js
│   ├── constants.js
│   ├── dataService.js
│   ├── filterEngine.js
│   ├── helpers.js
│   ├── searchEngine.js
│   ├── statsEngine.js
│   ├── uiManager.js
│   └── test.js
│
├── index.html
└── README.md
```

---

# 📊 Dashboard Highlights

✔ Interactive charts

✔ Team drill-down analytics

✔ Idea type exploration

✔ Dynamic filtering

✔ Instant search

✔ CSV export

✔ Responsive dark UI

✔ Modular JavaScript architecture

---

# 🚀 Getting Started

Clone the repository

```bash
git clone https://github.com/saisagar17/Dashboarding_2.git
```

Open the project

```bash
cd Dashboarding_2
```

Launch

Simply open

```
index.html
```

in your browser.

> Since the dashboard loads a local JSON file using `fetch()`, it is recommended to run it with a local development server (for example, the VS Code Live Server extension) rather than opening the HTML file directly.

---

# 📌 Future Enhancements

- Dashboard Themes
- Advanced Analytics
- Sorting Options
- Backend Integration
- Authentication
- Database Support
- Live Dashboard Updates
- Role-Based Access
- REST API Integration

---

# 👨‍💻 Author

**Saisagar Katrevpalli**

B.Tech – Computer Science & Engineering (AI & ML)

GitHub

https://github.com/saisagar17

LinkedIn

(Add your LinkedIn profile URL)

---

# 📄 License

This project is developed for learning, portfolio demonstration, and internal dashboard visualization purposes.
