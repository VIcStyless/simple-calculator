const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    if (!display.value) return;

    const result = Function(`"use strict"; return (${display.value})`)();

    if (!Number.isFinite(result)) {
      throw new Error("Invalid result");
    }

    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}

document.addEventListener("keydown", (event) => {
  if (/^[0-9+\-*/.]$/.test(event.key)) {
    appendValue(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Escape") {
    clearDisplay();
  } else if (event.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }
});
