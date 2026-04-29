const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const lettersDiv = document.getElementById("letters");
const numbersDiv = document.getElementById("numbers");
const colorPicker = document.getElementById("colorPicker");
const savedList = document.getElementById("savedList");

let colorMap = {};
let presets = {};
let currentPreset = null;

// =====================
// BUCHSTABEN A–Z + ÄÖÜ
// =====================
const letters = [
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  "Ä", "Ö", "Ü"
];

letters.forEach(letter => {
  let span = document.createElement("span");
  span.classList.add("letter");
  span.innerText = letter;

  span.onclick = () => {
    colorMap[letter] = colorPicker.value;
    span.style.backgroundColor = colorPicker.value;
  };

  lettersDiv.appendChild(span);
});

// =====================
// ZAHLEN 0–9
// =====================
for (let i = 0; i <= 9; i++) {
  let span = document.createElement("span");
  span.classList.add("letter");
  span.innerText = i;

  span.onclick = () => {
    colorMap[i] = colorPicker.value;
    span.style.backgroundColor = colorPicker.value;
  };

  numbersDiv.appendChild(span);
}

// =====================
// TEXT ANZEIGE
// =====================
textInput.addEventListener("input", () => {
  output.innerHTML = "";

  for (let char of textInput.value.toUpperCase()) {
    let span = document.createElement("span");
    span.innerText = char;

    if (colorMap[char]) {
      span.style.color = colorMap[char];
    }

    output.appendChild(span);
  }
});

// =====================
// SPEICHERN
// =====================
document.getElementById("saveBtn").onclick = () => {
  if (!currentPreset) {
    currentPreset = prompt("Name des Farbprofils:");
    if (!currentPreset) return;
  }

  presets[currentPreset] = structuredClone(colorMap);
  saveToStorage();
  renderPresets();
};

// =====================
// LADEN
// =====================
document.getElementById("loadBtn").onclick = () => {
  if (!currentPreset) {
    alert("Bitte ein Profil auswählen!");
    return;
  }

  colorMap = structuredClone(presets[currentPreset]);
  refreshLetters();
};

// =====================
// LÖSCHEN
// =====================
document.getElementById("deleteBtn").onclick = () => {
  if (!currentPreset) {
    alert("Bitte ein Profil auswählen!");
    return;
  }

  delete presets[currentPreset];
  currentPreset = null;
  colorMap = {};

  saveToStorage();
  renderPresets();
  refreshLetters();
};

// =====================
// PROFILE ANZEIGEN
// =====================
function renderPresets() {
  savedList.innerHTML = "";

  for (let name in presets) {
    let container = document.createElement("div");

    let btn = document.createElement("button");
    btn.innerText = name;

    btn.onclick = () => {
      currentPreset = name;

      document.querySelectorAll("#savedList button").forEach(b => {
        b.style.background = "";
      });

      btn.style.background = "lightblue";
    };

    let renameBtn = document.createElement("button");
    renameBtn.innerHTML = "&#9998;";

    renameBtn.onclick = () => {
      let newName = prompt("Neuer Name:", name);
      if (!newName || newName === name) return;

      presets[newName] = presets[name];
      delete presets[name];

      if (currentPreset === name) {
        currentPreset = newName;
      }

      saveToStorage();
      renderPresets();
    };

    container.appendChild(btn);
    container.appendChild(renameBtn);

    savedList.appendChild(container);
  }
}

// =====================
// HILFSFUNKTIONEN
// =====================
function refreshLetters() {
  document.querySelectorAll(".letter").forEach(span => {
    let key = span.innerText;
    span.style.backgroundColor = colorMap[key] || "";
  });
}

function saveToStorage() {
  localStorage.setItem("presets", JSON.stringify(presets));
}

// =====================
// LOAD FROM STORAGE
// =====================
let stored = localStorage.getItem("presets");

if (stored) {
  presets = JSON.parse(stored);
  renderPresets();
}