enum PageColors {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

let defaultName: string = "Гість";
let defaultAge: number = 18;

function getGreeting(name: string, age: number, hobby: string, exp: number): string {
  let message = `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. `;

  if (exp > 5) {
    message += `Вау, ти справжній експерт у ${hobby}!`;
  } else if (exp >= 1 && exp <= 5) {
    message += `Чудово, ти вже маєш досвід у ${hobby}.`;
  } else {
    message += `Все попереду! Починати нове хобі — це цікаво.`;
  }

  return message;
}

const script = document.getElementById("script") as HTMLButtonElement;
const outputDiv = document.getElementById("output") as HTMLDivElement;
const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;

const nameInput = document.getElementById("name") as HTMLInputElement;
const ageInput = document.getElementById("age") as HTMLInputElement;
const hobbyInput = document.getElementById("hobby") as HTMLInputElement;
const expInput = document.getElementById("exp") as HTMLInputElement;

// Попередній перегляд кольору
colorSelect.addEventListener("change", () => {
  document.body.style.transition = "background-color 0.5s ease";
  const selectedColor = colorSelect.value as keyof typeof PageColors;
  document.body.style.backgroundColor = PageColors[selectedColor];
});

script.addEventListener("click", () => {
  const name = nameInput.value.trim() || defaultName;
  const age = parseInt(ageInput.value) || defaultAge;
  const hobby = hobbyInput.value.trim() || "невідоме хобі";
  const exp = parseInt(expInput.value) || 0;

  // Валідація
  if (age < 0 || exp < 0) {
    outputDiv.innerHTML = "<span style='color:red;'>Вік або досвід не можуть бути від’ємними!</span>";
    return;
  }

  const text = getGreeting(name, age, hobby, exp);

  let colorList = "<ul>";
  for (let color in PageColors) {
    colorList += `<li>${PageColors[color as keyof typeof PageColors]}</li>`;
  }
  colorList += "</ul>";

  // Зміна фону
  const selectedColor = colorSelect.value as keyof typeof PageColors;
  document.body.style.transition = "background-color 0.5s ease";
  document.body.style.backgroundColor = PageColors[selectedColor];

  // Вивід із анімацією
  outputDiv.innerHTML = text + "<br><br>Доступні кольори:" + colorList;
  outputDiv.style.opacity = "0";
  setTimeout(() => (outputDiv.style.opacity = "1"), 100);
});