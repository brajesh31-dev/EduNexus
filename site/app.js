"use strict";

const byId = (id) => document.getElementById(id);
const rosterKey = "edunexus.roster.v1";
const themeKey = "edunexus.theme";
const demo = [
  { roll: 101, name: "Taylor Example", age: 19 },
  { roll: 102, name: "Jordan Sample", age: 17 },
  { roll: 103, name: "Casey Fiction", age: 22 },
  { roll: 104, name: "Morgan Example", age: 20 },
];

const editor = byId("editor");
const remove = byId("remove");
const form = byId("student-form");
const theme = byId("theme");
let records = demo;
let editing = null;
let deleting = null;
let storageAvailable = true;

function validRecord(record) {
  return (
    record &&
    Number.isInteger(record.roll) &&
    record.roll >= 1 &&
    record.roll <= 999999999 &&
    typeof record.name === "string" &&
    record.name.trim().length >= 1 &&
    record.name.length <= 120 &&
    Number.isInteger(record.age) &&
    record.age >= 1 &&
    record.age <= 130
  );
}

function readRecords() {
  try {
    const saved = localStorage.getItem(rosterKey);
    if (saved === null) {
      storageAvailable = true;
      return demo;
    }
    const value = JSON.parse(saved);
    if (
      !Array.isArray(value) ||
      !value.every(validRecord) ||
      new Set(value.map(({ roll }) => roll)).size !== value.length
    ) {
      throw new Error("Invalid saved roster");
    }
    storageAvailable = true;
    return value;
  } catch {
    storageAvailable = false;
    byId("notice").textContent =
      "Browser storage could not be read. Changes will stay in this tab.";
    return null;
  }
}

function save(next, message) {
  if (storageAvailable) {
    try {
      localStorage.setItem(rosterKey, JSON.stringify(next));
    } catch {
      storageAvailable = false;
    }
  }
  records = next;
  render();
  byId("notice").textContent = storageAvailable
    ? message
    : message + " Changes will stay in this tab.";
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
}

function action(label, record, handler) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute(
    "aria-label",
    label + " " + record.name + ", roll " + record.roll,
  );
  button.addEventListener("click", handler);
  return button;
}

function render() {
  let sum = 0;
  let youngest = 131;
  let oldest = 0;
  for (const { age } of records) {
    sum += age;
    youngest = Math.min(youngest, age);
    oldest = Math.max(oldest, age);
  }
  byId("count").textContent = records.length;
  byId("average").textContent = records.length
    ? (sum / records.length).toFixed(1)
    : "—";
  byId("range").textContent = records.length ? youngest + "–" + oldest : "—";

  const query = byId("search").value.trim().toLowerCase();
  const group = byId("filter").value;
  const visible = records
    .filter(
      ({ roll, name, age }) =>
        (String(roll).includes(query) || name.toLowerCase().includes(query)) &&
        (group === "all" || (group === "minor" ? age < 18 : age >= 18)),
    )
    .sort((first, second) => first.roll - second.roll);
  const body = document.createDocumentFragment();
  for (const record of visible) {
    const row = document.createElement("tr");
    for (const value of [record.roll, record.name, record.age]) {
      row.insertCell().textContent = value;
    }
    const edit = action("Edit", record, () => openEditor(record));
    const del = action("Delete", record, () => {
      deleting = record.roll;
      byId("remove-name").textContent =
        record.name + " (roll " + record.roll + ")";
      remove.returnValue = "";
      remove.showModal();
    });
    del.className = "danger";
    row.insertCell().append(edit, del);
    body.append(row);
  }
  byId("rows").replaceChildren(body);
  byId("summary").textContent = visible.length
    ? "Showing " + visible.length + " of " + records.length + " students."
    : records.length
      ? "No students match these filters."
      : "No students yet.";
}

function openEditor(record) {
  form.reset();
  editing = record ? record.roll : null;
  byId("editor-title").textContent = record ? "Edit student" : "Add student";
  byId("form-error").textContent = "";
  if (record) {
    byId("roll").value = record.roll;
    byId("name").value = record.name;
    byId("age").value = record.age;
  }
  editor.showModal();
}

byId("add").addEventListener("click", () => openEditor(null));
byId("cancel").addEventListener("click", () => editor.close());
byId("search").addEventListener("input", render);
byId("filter").addEventListener("change", render);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const record = {
    roll: byId("roll").valueAsNumber,
    name: byId("name").value.trim(),
    age: byId("age").valueAsNumber,
  };
  if (!validRecord(record)) {
    byId("form-error").textContent = "Enter a valid roll number, name and age.";
    return;
  }
  if (records.some(({ roll }) => roll === record.roll && roll !== editing)) {
    byId("form-error").textContent = "That roll number already exists.";
    byId("roll").focus();
    return;
  }
  const next = records.filter(({ roll }) => roll !== editing);
  next.push(record);
  editor.close();
  save(next, editing === null ? "Student added." : "Student updated.");
  byId("add").focus();
});

remove.addEventListener("close", () => {
  if (remove.returnValue !== "delete") return;
  save(
    records.filter(({ roll }) => roll !== deleting),
    "Student deleted.",
  );
  byId("add").focus();
});

const darkPreference = matchMedia("(prefers-color-scheme: dark)");
let savedTheme;
try {
  savedTheme = localStorage.getItem(themeKey);
} catch {
  savedTheme = null;
}
setTheme(savedTheme === null ? darkPreference.matches : savedTheme === "dark");
theme.addEventListener("click", () => {
  const dark = theme.getAttribute("aria-pressed") !== "true";
  setTheme(dark);
  try {
    localStorage.setItem(themeKey, dark ? "dark" : "light");
  } catch {
    // The theme still applies to the current tab.
  }
});

window.addEventListener("storage", (event) => {
  if (event.key !== rosterKey && event.key !== null) return;
  const incoming = readRecords();
  if (incoming === null) return;
  if (editor.open) editor.close();
  if (remove.open) {
    remove.returnValue = "";
    remove.close();
  }
  records = incoming;
  render();
  byId("notice").textContent = "Roster refreshed from browser storage.";
});

records = readRecords() ?? demo;
render();
