const patientsList = document.getElementById("patientsList");
const toggleTheme = document.getElementById("toggleTheme");

function renderPatients() {
  const summary = getPatientSummary();

  if (!summary.length) {
    patientsList.innerHTML = "<li>Nenhum paciente cadastrado.</li>";
    return;
  }

  patientsList.innerHTML = summary
    .map(
      (item) => `
      <li>
        <div class="patient-line">
          <strong>${item.patient}</strong>
          <span>${item.total} consultas</span>
        </div>
        <p class="muted">Última consulta: ${normalizeDateBr(item.lastDate)}</p>
        <p class="muted">Realizadas: ${item.realizada} • Agendadas: ${item.agendada} • Canceladas: ${item.cancelada}</p>
      </li>
    `
    )
    .join("");
}

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleTheme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

renderPatients();
