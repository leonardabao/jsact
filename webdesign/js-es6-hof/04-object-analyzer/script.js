// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...
const enabled = Object.entries(settings).filter(([key, value]) => value);
document.getElementById("enabled_settings").innerHTML = enabled.map(([key]) => <li>${key}</li>).join("");

document.getElementById("enabled_count").textContent = enabled.length;

const rebuilt = Object.fromEntries(enabled);
document.getElementById("rebuilt_object").textContent = JSON.stringify(rebuilt, null, 2);