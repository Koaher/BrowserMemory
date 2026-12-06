// BrowserMemory: localStorage discovery lab

const nameInput = document.getElementById("creature-name");
const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");
const clearBtn = document.getElementById("clear-btn");
const message = document.getElementById("message");

// Save the creature as an object (turned into a JSON string)
function saveCreature() {
  const creature = { name: nameInput.value, power: 9000 };
  localStorage.setItem("creature", JSON.stringify(creature));
  message.textContent = "Saved " + creature.name + "!";
}

// Get the creature back from storage and show it in the input
function loadCreature() {
  const saved = localStorage.getItem("creature");

  if (saved === null) {
    message.textContent = "Nothing saved yet.";
  } else {
    const creature = JSON.parse(saved);
    nameInput.value = creature.name;
    message.textContent = "Loaded " + creature.name + " (power " + creature.power + ").";
  }
}

// Remove the creature from storage and clear the input
function clearCreature() {
  localStorage.removeItem("creature");
  nameInput.value = "";
  message.textContent = "Creature cleared.";
}

saveBtn.addEventListener("click", saveCreature);
loadBtn.addEventListener("click", loadCreature);
clearBtn.addEventListener("click", clearCreature);

// Restore automatically when the page loads (defer makes this safe)
loadCreature();
