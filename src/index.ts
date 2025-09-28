enum PageColors {
  Red = "red",
  Green = "green",
  Blue = "blue",
}

// Дефолтні значення name/age
let defaultName: string = "Гість";
let defaultAge: number = 18;

// Функція привітання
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

// Обробка подій при натисканні на кнопку
const script = document.getElementById("script") as HTMLButtonElement;
const outputDiv = document.getElementById("output") as HTMLDivElement;
const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;

script.addEventListener("click", () => {
  const name = (document.getElementById("name") as HTMLInputElement).value || defaultName;
  const age = parseInt((document.getElementById("age") as HTMLInputElement).value) || defaultAge;
  const hobby = (document.getElementById("hobby") as HTMLInputElement).value || "невідоме хобі";
  const exp = parseInt((document.getElementById("exp") as HTMLInputElement).value) || 0;

  const text = getGreeting(name, age, hobby, exp);

  // Перебір enum і вивід списку
  let colorList = "<ul>";
  for (let color in PageColors) {
    colorList += `<li>${PageColors[color as keyof typeof PageColors]}</li>`;
  }
  colorList += "</ul>";

  // Зміна фону
  const selectedColor = colorSelect.value as keyof typeof PageColors;
  document.body.style.backgroundColor = PageColors[selectedColor];

  // Вивід у div
  outputDiv.innerHTML = text + "<br><br>Доступні кольори:" + colorList;
});