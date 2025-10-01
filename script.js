const display = document.getElementById('display');
    let currentInput = '0';

    // Update the calculator display
    function updateDisplay() {
      display.textContent = currentInput;
    }

    // Append number to input
    function appendNumber(num) {
      if (currentInput === '0') {
        currentInput = num;
      } else {
        currentInput += num;
      }
      updateDisplay();
    }

    // Append operator
    function appendOperator(op) {
      if (/[+\-*/]$/.test(currentInput)) {
        currentInput = currentInput.slice(0, -1) + op; // Replace last operator
      } else {
        currentInput += op;
      }
      updateDisplay();
    }

    // Clear the display
    function clearDisplay() {
      currentInput = '0';
      updateDisplay();
    }

    // Calculate the result
    function calculateResult() {
      try {
        const result = eval(currentInput); // safe here since input comes only from buttons
        if (result === Infinity || isNaN(result)) {
          currentInput = "Error";
        } else {
          currentInput = result.toString();
        }
      } catch {
        currentInput = "Error";
      }
      updateDisplay();
    }

    // Handle keyboard input
    document.addEventListener('keydown', (event) => {
      const key = event.key;
      if (!isNaN(key)) {
        appendNumber(key);
      } else if (['+', '-', '*', '/'].includes(key)) {
        appendOperator(key);
      } else if (key === 'Enter' || key === '=') {
        calculateResult();
      } else if (key === 'Escape') {
        clearDisplay();
      } else if (key === '.') {
        appendNumber('.');
      }
    });