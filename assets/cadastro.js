const form = document.getElementById("cadastroForm");
const feedback = document.getElementById("feedback");
const toggleTheme = document.getElementById("toggleTheme");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const payload = {
    patient: formData.get("patient").toString().trim(),
    date: formData.get("date").toString(),
    specialty: formData.get("specialty").toString().trim(),
    doctor: formData.get("doctor").toString().trim(),
    status: formData.get("status").toString(),
    notes: formData.get("notes").toString().trim(),
  };

  addConsulta(payload);

  feedback.textContent = `Consulta de ${payload.patient} cadastrada com sucesso para ${normalizeDateBr(payload.date)}.`;
  form.reset();
});

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleTheme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
