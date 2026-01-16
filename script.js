// Write a Bmi Calculator

function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;

  if (isNaN(weight) || isNaN(height) || height <= 0 || weight <= 0) {
    document.getElementById("result").innerHTML = "Please enter valid values";
    return;
  }

  const bmi = weight / (height * height);
  const bmiRounded = bmi.toFixed(2);

  let category = "";
  let categoryClass = "";

  if (bmi < 18.5) {
    category = "underweight";
    categoryClass = "underweight";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal weight";
    categoryClass = "normal";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "overweight";
    categoryClass = "overweight";
  } else {
    category = "obese";
    categoryClass = "obese";
  }

  document.getElementById(
    "result"
  ).innerHTML = `Your BMI is: <strong>${bmiRounded}</strong><br>
    <span class= "category ${categoryClass}">${category}</span>
    `;
}
