# Notes App

## Overview

Notes App is a simple web-based note-taking application built using HTML, CSS, and JavaScript. It allows users to create, save, and delete notes directly in the browser. Saved notes are stored using the browser's Local Storage, allowing them to persist even after the page is refreshed.

Live Link:- https://asifsaifi2006.github.io/Notes_App/

## Features

- Create unlimited notes.
- Edit notes using a textarea.
- Save notes to the browser's Local Storage.
- Delete notes individually.
- Automatically restores saved notes when the application loads.
- Clean and responsive user interface.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Browser Local Storage API

---

## Project Structure

```
Notes-App/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
    ├── notes.png
    ├── edit.png
    ├── delete.png
    ├── checked.png
    └── unchecked.png
```

---

## How It Works

1. Click the **Create Notes** button to create a new note.
2. Enter your text inside the note.
3. Click the save icon to store the note in Local Storage.
4. Click the save icon again to unsave the note.
5. Click the delete icon to permanently remove the note.

When the application is reopened or refreshed, all saved notes are automatically loaded from Local Storage.

---

## Installation

1. Clone the repository.

```bash
git clone https://github.com/your-username/notes-app.git
```

2. Navigate to the project folder.

```bash
cd notes-app
```

3. Open `index.html` in your preferred web browser.

No additional dependencies or installation steps are required.

---

## Browser Support

The application works in all modern browsers that support:

- HTML5
- CSS3
- JavaScript ES6
- Local Storage API

Examples include:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

---

## Future Improvements

- Edit and auto-save notes.
- Search functionality.
- Categories or tags.
- Dark mode.
- Rich text formatting.
- Export notes as PDF or text files.
- Synchronization using a backend database.
- Drag-and-drop note organization.

---

## Known Limitations

- Notes are stored only in the current browser.
- Clearing browser storage removes all saved notes.
- Saved state is based on the note content, so identical notes may cause unexpected behavior.
- Notes are not synchronized across devices.

---

## Learning Objectives

This project demonstrates:

- DOM Manipulation
- Event Handling
- Dynamic Element Creation
- Local Storage
- Arrays and Objects in JavaScript
- Responsive UI Design
- CRUD operations in a front-end application

---

## License

This project is intended for educational and personal learning purposes. You are free to modify and use it as needed.

---

## Author

Developed by **Asif Saifi**.
