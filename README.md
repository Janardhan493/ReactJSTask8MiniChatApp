# Mini Chat Application (React.js)

A simple and responsive mini chat application built with React.js to demonstrate fundamental frontend development concepts, specifically state management and dynamic UI rendering.

## 🚀 Objective
This project was designed as a practice task to master:
* The `useState` hook for local state management.
* Handling forms and user inputs in React.
* Dynamic lists and conditional rendering using JavaScript array methods (`.map()`).

---

## 🛠️ Features & Requirements Met

### 1. UI Setup
* **Chat Container:** A centered, clean card layout holding the input controls and message logs.
* **Input Area:** An text input field allowing users to type messages seamlessly.
* **Action Button:** A distinctive "Send Message" button to submit text.

### 2. Core Functionality
* **State Management:** Utilizes React's `useState` hook to keep track of the current typed input value and the history list of all sent messages.
* **Controlled Components:** The text input updates the application state dynamically on every keystroke.
* **Form Submission & Reset:** Clicking the button (or pressing `Enter`) appends the text bubble below the input area and instantly resets the input field.
* **Chronological Order:** Messages are rendered sequentially in the exact order they are sent.

---

## 📦 Project Structure

```text
src/
├── App.jsx          # Main entry component
├── Task8ChatApp.jsx      # Core Chat Application logic and UI
├── Task8ChatApp.css      # Custom styling for the chat container
└── main.jsx         # App bootstrapping
