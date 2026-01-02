let displayValue = document.querySelector("#calculator-screen");

let buttonsValue = document.querySelectorAll(".btn");

let currentValue = "";

let arr = [...buttonsValue];

function calculator() {
  arr.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      buttonText = e.target.innerHTML;

      if (buttonText == "=") {
        currentValue = eval(currentValue);
        displayValue.value = currentValue;
      } else if (buttonText == "AC") {
        currentValue = "";
        displayValue.value = currentValue;
      } else if (buttonText == "DEL") {
        currentValue = currentValue.substring(0, currentValue.length - 1);
        displayValue.value = currentValue;
      } else {
        currentValue += e.target.innerHTML;
        displayValue.value = currentValue;
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if ("0123456789+-*/.%".includes(e.key)) {
      console.log(e.key);

      currentValue += e.key;
      displayValue.value = currentValue;
    } else if (e.key == "Enter") {
      currentValue = eval(currentValue);
      displayValue.value = currentValue;
    } else if (e.key == "Backspace") {
      currentValue = currentValue.substring(0, currentValue.length - 1);
      displayValue.value = currentValue;
    } else if (e.key == "Escape") {
      currentValue = "";
      displayValue.value = currentValue;
    } else {
      return;
    }
  });
}
calculator();
