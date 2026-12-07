<div align="center">

# ✅ Task Manager

**A clean, responsive productivity app to create, organize and track your tasks.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## 📖 Overview

Task Manager is a front-end productivity application built with **vanilla HTML, CSS and JavaScript (ES6+)**. It supports full **CRUD** operations (Create, Read, Update, Delete) and saves everything in the browser using the **localStorage API**, so your tasks are still there after you refresh or close the page.

There is no server, no framework and no installation. It works instantly in any modern browser, on desktop and mobile.

## ✨ Features

- ➕ **Add tasks** with a category and an optional due date
- ✏️ **Edit** and 🗑️ **delete** tasks at any time
- ☑️ **Mark tasks as complete** with a strike-through effect
- 🗂️ **Categories:** Work, Personal and Study, each with its own colored badge
- 🔎 **Filter** by All, Active or Completed
- 🔍 **Live search** to find tasks quickly
- ⏰ **Overdue highlighting** for tasks past their due date
- 🖱️ **Drag and drop** to reorder tasks
- 💾 **Persistent data** saved in localStorage
- 🎞️ **Smooth animations** when adding and removing tasks
- 📱 **Responsive design** that works on any screen size
- 📜 **Scrollable task list** with a fixed header and controls

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 | Flexbox layout, transitions and animations |
| JavaScript (ES6+) | Application logic and state management |
| DOM Manipulation | Rendering and updating the task list |
| localStorage API | Saving tasks in the browser |

🌐 **Live demo:** [Task-Manager](https://habtuna24.github.io/Datheon_Full_Stack_Web_Development_Internship/task-2-task-manager/)

## 🚀 Getting Started

No setup is needed.

1. **Download or clone** the repository:
   ```bash
   git clone https://github.com/habtuna24/Datheon_Full_Stack_Web_Development_Internship.git
   cd Datheon_Full_Stack_Web_Development_Internship/task-2-task-manager
   ```
2. **Open** `index.html` in your browser.

That's it. The app runs in your browser.

## 📁 Project Structure

```
task-manager/
├── index.html    # Page structure
├── style.css     # Styling, layout and animations
├── script.js     # App logic (CRUD, filters, storage)
└── README.md     # Project documentation
```

## 🧠 How It Works

- **State:** all tasks live in a JavaScript array of objects (`id`, `text`, `category`, `due`, `completed`).
- **Rendering:** a single `render()` function rebuilds the list from the state, applying the active filter and search term.
- **Persistence:** `saveToLocalStorage()` runs after every change, and `loadFromLocalStorage()` restores the tasks on page load.
- **Safety:** task text is inserted with `textContent`, which prevents HTML injection.

## 🔮 Future Improvements

- Task priorities (low, medium, high)
- Dark mode toggle
- Export and import tasks as JSON
- Custom categories

## 👤 Author

**Habtamu Teklehaymanot**
GitHub: [@habtuna24](https://github.com/habtuna24)

---

<div align="center">

Built as part of the Datheon Full Stack Web Development Internship.

⭐ If you found this project useful, consider giving it a star.

</div>
