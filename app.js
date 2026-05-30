const firstLetterSelect = document.getElementById("firstLetter");
const genderSelect = document.getElementById("gender");
const generateBtn = document.getElementById("generateBtn");
const resultEl = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");
const statusEl = document.getElementById("status");
const nameCountEl = document.getElementById("nameCount");

let currentName = "";

function populateLetterOptions() {
  const letters = new Set(
    NAMES.map((entry) => entry.name.charAt(0).toUpperCase())
  );

  [...letters]
    .sort()
    .forEach((letter) => {
      const option = document.createElement("option");
      option.value = letter;
      option.textContent = letter;
      firstLetterSelect.appendChild(option);
    });
}
// Builds the first-letter dropdown from letters that exist in the name list.

function filterNames(letter, gender) {
  return NAMES.filter((entry) => {
    const matchesLetter =
      !letter || entry.name.charAt(0).toUpperCase() === letter;
    const matchesGender = gender === "all" || entry.gender === gender;
    return matchesLetter && matchesGender;
  });
}
// Returns names that match the selected first letter and style filters.

function pickRandomName(pool) {
  if (pool.length === 0) {
    return null;
  }

  const index = Math.floor(Math.random() * pool.length);
  return pool[index].name;
}
// Chooses one random name from the filtered pool, or null if the pool is empty.

function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.remove("hidden");
  statusEl.style.color = isError ? "#f85149" : "";

  clearTimeout(showStatus.timeoutId);
  showStatus.timeoutId = setTimeout(() => {
    statusEl.classList.add("hidden");
  }, 3000);
}
// Shows a temporary status message below the generate button.

function updateNameCount() {
  const letter = firstLetterSelect.value;
  const gender = genderSelect.value;
  const pool = filterNames(letter, gender);
  const letterLabel = letter ? `starting with "${letter}"` : "in the database";

  nameCountEl.textContent = `${pool.length} name${pool.length === 1 ? "" : "s"} ${letterLabel}`;
}
// Updates the footer with how many names match the current filters.

function displayName(name) {
  resultEl.classList.add("fade");

  setTimeout(() => {
    if (name) {
      resultEl.textContent = name;
      resultEl.classList.remove("placeholder");
      copyBtn.classList.remove("hidden");
      currentName = name;
    } else {
      resultEl.textContent = "No names match your filters";
      resultEl.classList.add("placeholder");
      copyBtn.classList.add("hidden");
      currentName = "";
    }

    resultEl.classList.remove("fade");
  }, 120);
}
// Animates and renders the generated name in the result area.

function generateName() {
  const letter = firstLetterSelect.value;
  const gender = genderSelect.value;
  const pool = filterNames(letter, gender);
  const name = pickRandomName(pool);

  displayName(name);
  updateNameCount();
}
// Picks and displays a random name using the current filter settings.

async function copyName() {
  if (!currentName) {
    return;
  }

  try {
    await navigator.clipboard.writeText(currentName);
    showStatus("Copied to clipboard");
  } catch {
    showStatus("Could not copy — try selecting the name manually", true);
  }
}
// Copies the current generated name to the clipboard.

function init() {
  populateLetterOptions();
  updateNameCount();

  generateBtn.addEventListener("click", generateName);
  copyBtn.addEventListener("click", copyName);

  firstLetterSelect.addEventListener("change", updateNameCount);
  genderSelect.addEventListener("change", updateNameCount);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && document.activeElement !== copyBtn) {
      generateName();
    }
  });
}
// Wires up controls and initializes the page on load.

init();
