# Basic Calculator Project

A responsive, user-friendly calculator built using **HTML**, **CSS**, and **JavaScript**. This project fulfills the core requirements of a basic arithmetic calculator and includes keyboard support and error handling.

##  Project Requirements

### ✅ User Interface
- Clean layout with a display for input and results
- Buttons for digits (0–9), decimal point, and operators (+, −, ×, ÷)
- Special buttons for **Clear (C)** and **Equals (=)**
- Responsive design with hover effects and color-coded operators

### ✅ Functionality
- Users can input numbers and operators via buttons or keyboard
- Real-time display updates
- Calculates results using JavaScript `eval()` (safe due to controlled input)
- Handles division by zero and invalid expressions gracefully

### ✅ Operations Supported
- Addition, Subtraction, Multiplication, Division
- Follows correct order of operations (BODMAS/BIDMAS)

### Input Handling
- Button clicks and keyboard input are both supported
- Prevents multiple decimal points in a single number
- Backspace support for deleting last character

### Error Handling
- Displays `"Error"` for invalid expressions or division by zero
- Prevents malformed inputs like consecutive operators

## Technologies Used
- HTML5 for structure
- CSS3 for styling (Flexbox + Grid)
- Vanilla JavaScript for logic and interactivity

## File Structure
```
Basic calculator/
│
├── index.html # HTML structure of the app
├── style.css  #CSS styling (if separated)
├── script.js  #JavaScript logic (if separated)
└── README.md  #This file
```

## How to Run

1. Clone or download the repository.
2. Open `index.html` in any modern browser.
3. Use mouse or keyboard to interact with the calculator.

