const STORAGE_KEY = "consultafacil:consultas";

const defaultHistoryItems = [
  {
    id: "c1",
    patient: "Ana Silva",
    date: "2026-03-20",
    specialty: "Cardiologia",
    doctor: "Dra. Carla Mendes",
    status: "realizada",
    notes: "Consulta de rotina com ajuste de medicação e recomendação de caminhada diária.",
  },
  {
    id: "c2",
    patient: "Ana Silva",
    date: "2026-04-05",
    specialty: "Dermatologia",
    doctor: "Dr. Bruno Matos",
    status: "realizada",
    notes: "Avaliação de alergia cutânea. Prescrito creme tópico por 10 dias.",
  },
  {
    id: "c3",
    patient: "Ana Silva",
    date: "2026-04-18",
    specialty: "Ortopedia",
    doctor: "Dra. Fernanda Leal",
    status: "agendada",
    notes: "Retorno para revisão de dor lombar e análise de exame de imagem.",
  },
  {
    id: "c4",
    patient: "Ana Silva",
    date: "2026-04-30",
    specialty: "Nutrição",
    doctor: "Dr. Lucas Ferreira",
    status: "cancelada",
    notes: "Paciente solicitou reagendamento por conflito de horário.",
  },
];

function loadConsultas() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultHistoryItems));
    return [...defaultHistoryItems];
  }

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch (error) {
    console.warn("Erro ao ler armazenamento. Recriando base inicial.", error);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultHistoryItems));
  return [...defaultHistoryItems];
}

function saveConsultas(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function addConsulta(entry) {
  const existing = loadConsultas();
  const next = [
    ...existing,
    {
      id: `c${Date.now()}`,
      ...entry,
    },
  ];
  saveConsultas(next);
  return next;
}

function normalizeDateBr(dateIso) {
  const [year, month, day] = dateIso.split("-");
  return `${day}/${month}/${year}`;
}

function getPatientSummary() {
  const all = loadConsultas();
  const grouped = all.reduce((acc, item) => {
    if (!acc[item.patient]) {
      acc[item.patient] = {
        patient: item.patient,
        total: 0,
        realizada: 0,
        agendada: 0,
        cancelada: 0,
        lastDate: item.date,
      };
    }

    acc[item.patient].total += 1;
    acc[item.patient][item.status] += 1;
    if (item.date > acc[item.patient].lastDate) {
      acc[item.patient].lastDate = item.date;
    }
    return acc;
  }, {});

  return Object.values(grouped).sort((a, b) => a.patient.localeCompare(b.patient));
}
