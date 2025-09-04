const steps = [
  "Think of your date of birth.",
  "Take the month you were born (e.g., Jan = 1, Feb = 2, ...).",
  "Multiply the month number by 2.",
  "Add 5 to the obtained number.",
  "Multiply the result by 5.",
  "Now, put one zero at the end of the number (e.g., 234 becomes 2340).",
  "Add the date of your birth."
];

let currentStep = 0;
const instructionsDiv = document.getElementById("instructions");
const nextBtn = document.getElementById("nextBtn");
const inputSection = document.getElementById("inputSection");

function showStep() {
  if (currentStep < steps.length) {
    instructionsDiv.innerText = steps[currentStep];
    currentStep++;
    if (currentStep === steps.length) {
      nextBtn.style.display = "none";
      inputSection.style.display = "block";
    }
  }
}

function revealDOB() {
  const val = parseInt(document.getElementById("finalNumber").value);
  const str = val.toString();
  const len = str.length;
  let day, month;

  if (len === 4) {
    day = parseInt(str.slice(2)) - 50;
    month = parseInt(str.slice(0, 2)) - 2;
  } else if (len === 3) {
    day = parseInt(str.slice(1)) - 50;
    month = parseInt(str[0]) - 2;
  } else {
    document.getElementById("result").innerText = "Invalid input.";
    return;
  }

  const months = [
    "Invalid", "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const resultText = month > 0 && month <= 12
    ? `Your date of birth is ${day} ${months[month]}`
    : "Invalid month";

  document.getElementById("result").innerText = resultText + "\nYear aap khud jaantein ho!";
}

nextBtn.onclick = showStep;
showStep();

// Navigation functions for connecting steps
function goToStep0() {
  window.location.href = "step0.html";
}

function goToStep1() {
  window.location.href = "step1.html";
}

function goToStep2() {
  window.location.href = "step2.html";
}

function goToStep3() {
  window.location.href = "step3.html";
}

function goToStep4() {
  window.location.href = "step4.html";
}

function goToStep5() {
  window.location.href = "step5.html";
}

function goToStep6() {
  window.location.href = "step6.html";
}

function goToStep7() {
  window.location.href = "step7.html";
}

function goToStep8() {
  window.location.href = "step8.html";
}

function revealBirthday() {
  const val = parseInt(document.getElementById("finalNumber").value);
  
  if (isNaN(val) || !val) {
    document.getElementById("result").innerHTML = "❌ Please enter a valid number!";
    return;
  }
  
  const str = val.toString();
  const len = str.length;
  let day, month;

  if (len === 4) {
    day = parseInt(str.slice(2)) - 50;
    month = parseInt(str.slice(0, 2)) - 2;
  } else if (len === 3) {
    day = parseInt(str.slice(1)) - 50;
    month = parseInt(str[0]) - 2;
  } else {
    document.getElementById("result").innerHTML = "❌ Invalid input. Please check your calculation.";
    return;
  }

  const months = [
    "Invalid", "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (day > 0 && day <= 31 && month >= 1 && month <= 12) {
    document.getElementById("result").innerHTML = `
      🎉 <strong>Your birthday is: ${day} ${months[month]}</strong> 🎂<br>
      <small>(Year aap khud jaantein ho!)</small>
    `;
    
    // Extra confetti for success (only if confetti is available)
    if (typeof confetti !== 'undefined') {
      setTimeout(() => {
        confetti({
          particleCount: 200,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 200,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 500);
    }
  } else {
    document.getElementById("result").innerHTML = "❌ Invalid day or month. Please check your calculation.";
  }
}

// Legacy function (keeping for backward compatibility)
function goToStep10() {
  window.location.href = "step10.html";
}

function goToStep11() {
  const userInput = prompt("Enter the final number you got:");
  const result = parseInt(userInput);

  if (isNaN(result)) {
    alert("❌ Please enter a valid number.");
    return;
  }

  const str = result.toString();
  const len = str.length;
  let day, month;

  if (len === 4) {
    const r1 = result % 10;
    const r2 = Math.floor((result % 100) / 10);
    const r3 = Math.floor((result % 1000) / 100);
    const r4 = Math.floor((result % 10000) / 1000);

    day = (r2 * 10 + r1) - 50;
    month = (r4 * 10 + r3) - 2;
  } else if (len === 3) {
    const r1 = result % 10;
    const r2 = Math.floor((result % 100) / 10);
    const r3 = Math.floor((result % 1000) / 100);

    day = (r2 * 10 + r1) - 50;
    month = r3 - 2;
  } else {
    alert("❌ Invalid number length.");
    return;
  }

  const months = [
    "Invalid", "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (day > 0 && day <= 31 && month >= 1 && month <= 12) {
    alert(`🎉 Your birthday is: ${day} ${months[month]} 🎂\n(Year aap khud jaantein ho!)`);
  } else {
    alert("❌ Invalid day or month.");
  }
}