let button = document.querySelector("button");
let h1 = document.querySelector("h1");
let p = document.querySelector("p");
let icon = document.querySelector("i");
let section = document.getElementById("section");

let dices = [
  "fa-solid fa-dice-one",
  "fa-solid fa-dice-two",
  "fa-solid fa-dice-three",
  "fa-solid fa-dice-four",
  "fa-solid fa-dice-five",
  "fa-solid fa-dice-six",
];

let colors = [
  "#FF0000",
  "#00FF00",
  "#0000FF",
  "#FFFF00",
  "#FF00FF",
  "#00FFFF",
  "#800000",
  "#808000",
  "#008000",
  "#800080",
  "#008080",
  "#000080",
  "#FFA500",
  "#A52A2A",
  "#8A2BE2",
  "#5F9EA0",
  "#7FFF00",
  "#D2691E",
  "#FF7F50",
  "#6495ED",
  "#DC143C",
  "#00CED1",
  "#9400D3",
  "#FF1493",
  "#1E90FF",
  "#B22222",
  "#228B22",
  "#FFD700",
  "#DAA520",
  "#ADFF2F",
  "#4B0082",
  "#F08080",
  "#20B2AA",
  "#87CEFA",
  "#778899",
  "#32CD32",
  "#FF69B4",
  "#CD5C5C",
  "#4CAF50",
  "#3F51B5",
  "#009688",
  "#E91E63",
  "#9C27B0",
  "#673AB7",
  "#2196F3",
  "#03A9F4",
  "#00BCD4",
  "#8BC34A",
  "#CDDC39",
  "#FFC107",
  "#FF9800",
  "#FF5722",
  "#795548",
  "#607D8B",
  "#2E8B57",
  "#6A5ACD",
  "#708090",
  "#00FA9A",
  "#48D1CC",
  "#C71585",
  "#191970",
  "#FFE4B5",
  "#FFDEAD",
  "#000000",
  "#808080",
  "#C0C0C0",
  "#FFFFFF",
  "#FA8072",
  "#F4A460",
  "#2F4F4F",
  "#FF6347",
  "#40E0D0",
  "#EE82EE",
  "#F5DEB3",
  "#9ACD32",
  "#7B68EE",
  "#6B8E23",
  "#B0C4DE",
  "#FFB6C1",
  "#BC8F8F",
  "#DB7093",
  "#FFEFD5",
  "#98FB98",
  "#AFEEEE",
  "#DDA0DD",
  "#BDB76B",
  "#556B2F",
  "#FF4500",
  "#2E8B57",
  "#4682B4",
  "#D8BFD8",
  "#00FF7F",
  "#468499",
  "#FF6F61",
  "#6A0572",
  "#AB47BC",
  "#26A69A",
  "#EF5350",
  "#29B6F6",
  "#66BB6A",
];

let result = async () => {
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  section.style.background = randomColor;

  let randomDice = dices[Math.floor(Math.random() * dices.length)];
  icon.className = randomDice;

  let response = await fetch("https://dummyjson.com/quotes/random");
  let data = await response.json();

  h1.innerText = data.quote;
  p.innerText = data.author;
};

button.addEventListener("click", result);
