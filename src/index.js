var PageColors;
(function (PageColors) {
    PageColors["Red"] = "red";
    PageColors["Green"] = "green";
    PageColors["Blue"] = "blue";
})(PageColors || (PageColors = {}));
// Дефолтні значення name/age
let defaultName = "Гість";
let defaultAge = 18;
// Функція привітання
function getGreeting(name, age, hobby, exp) {
    let message = `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. `;
    if (exp > 5) {
        message += `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (exp >= 1 && exp <= 5) {
        message += `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        message += `Все попереду! Починати нове хобі — це цікаво.`;
    }
    return message;
}
// Обробка подій при натисканні на кнопку
const script = document.getElementById("script");
const outputDiv = document.getElementById("output");
const colorSelect = document.getElementById("colorSelect");
script.addEventListener("click", () => {
    const name = document.getElementById("name").value || defaultName;
    const age = parseInt(document.getElementById("age").value) || defaultAge;
    const hobby = document.getElementById("hobby").value || "невідоме хобі";
    const exp = parseInt(document.getElementById("exp").value) || 0;
    const text = getGreeting(name, age, hobby, exp);
    // Перебір enum і вивід списку
    let colorList = "<ul>";
    for (let color in PageColors) {
        colorList += `<li>${PageColors[color]}</li>`;
    }
    colorList += "</ul>";
    // Зміна фону
    const selectedColor = colorSelect.value;
    document.body.style.backgroundColor = PageColors[selectedColor];
    // Вивід у div
    outputDiv.innerHTML = text + "<br><br>Доступні кольори:" + colorList;
});
