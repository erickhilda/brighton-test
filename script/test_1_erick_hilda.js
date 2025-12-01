const counter = 77777;

// Format angka dengan separator ribuan menggunakan koma
const formattedCounter = counter.toLocaleString("en-US");

// Tampilkan pada halaman
document.getElementById("counter-display").textContent = formattedCounter;

const personName = "Erick Hilda";
const nameSuffix = "CrossTechnoDeveloper";

const fullName = personName + " " + nameSuffix;
document.getElementById("full-name-display").textContent = personName;

function replaceOwithA(text) {
  return text.replace(/o/g, "A");
}

var replacedName = replaceOwithA(fullName);
document.getElementById("replaced-name-display").textContent = replacedName;

var city = new Map([
  [1, "Surabaya"],
  [2, "Jakarta"],
  [3, "Semarang"],
  [4, "Makassar"],
]);
city.set(3, "Samarinda");
console.log(city);
for (const [key, value] of city) {
  document.getElementById(
    "city-display"
  ).innerHTML += `<li>${key}: ${value}</li>`;
}

city.set(5, "Aceh");

for (const [key, value] of city) {
  document.getElementById(
    "city-display-2"
  ).innerHTML += `<li>${key}: ${value}</li>`;
}

const fruits = new Map([
  ["fruit", "Orange"],
  ["animal", "Dog"],
  ["bird", "Eagle"],
  ["food", "Rice"],
]);
fruits.set("animal", "Cat");
console.log(fruits);
for (const [key, value] of fruits) {
  document.getElementById(
    "fruits-display"
  ).innerHTML += `<li>${key}: ${value}</li>`;
}

const result = [...city, ...fruits];
console.log(result);
for (const [key, value] of result) {
  document.getElementById(
    "result-display"
  ).innerHTML += `<li>${key}: ${value}</li>`;
}

function gambarPattern(width, height) {
  const pattern1 = "abcxyz";
  const pattern2 = "xyzdef";

  let output = "";

  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      if (row % 2 === 0) {
        output += pattern1[col % 6];
      } else {
        output += pattern2[col % 6];
      }
      if (col < width - 1) {
        output += " ";
      }
    }
    output += "\n";
  }

  return output;
}

const patternResult = gambarPattern(12, 6);
console.log(patternResult);
document.getElementById("pattern-display").textContent = patternResult;
