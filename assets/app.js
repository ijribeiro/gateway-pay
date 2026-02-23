const list = document.getElementById("historyList");
const template = document.getElementById("entryTemplate");
const searchInput = document.getElementById("searchInput");
const toggleTheme = document.getElementById("toggleTheme");

function render(items) {
  list.innerHTML = "";

  if (!items.length) {
    list.innerHTML = '<li class="timeline__item">Nenhum resultado encontrado.</li>';
    return;
  }

  const ordered = [...items].sort((a, b) => b.date.localeCompare(a.date));

  ordered.forEach((entry) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".timeline__date").textContent = normalizeDateBr(entry.date);
    clone.querySelector(".timeline__specialty").textContent = `${entry.specialty} • ${entry.patient}`;
    clone.querySelector(".timeline__doctor").textContent = entry.doctor;
    clone.querySelector(".timeline__notes").textContent = entry.notes;

    const status = clone.querySelector(".timeline__status");
    status.textContent = entry.status;
    status.classList.add(`status--${entry.status}`);

    list.appendChild(clone);
  });
}

searchInput.addEventListener("input", (event) => {
  const term = event.target.value.toLowerCase().trim();

  const filtered = loadConsultas().filter((entry) =>
    [entry.patient, entry.specialty, entry.doctor, entry.status, entry.notes]
      .join(" ")
      .toLowerCase()
      .includes(term)
  );

  render(filtered);
});

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleTheme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

render(loadConsultas());
