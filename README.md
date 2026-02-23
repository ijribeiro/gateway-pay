# gateway-pay

Protótipo de aplicativo web responsivo para clínicas e pacientes acompanharem histórico de consultas.

## Páginas da demo

- `index.html`: timeline com histórico e busca dinâmica.
- `cadastro.html`: formulário para cadastrar novas consultas.
- `pacientes.html`: resumo consolidado por paciente.

## Como executar

Como é um front-end estático, você pode abrir os arquivos HTML direto no navegador.
Se preferir, rode um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse:

- `http://localhost:8000/index.html`
- `http://localhost:8000/cadastro.html`
- `http://localhost:8000/pacientes.html`

## Funcionalidades

- Navegação entre múltiplas páginas.
- Cadastro dinâmico de consulta (persistido no `localStorage`).
- Histórico pesquisável por paciente, especialidade, médico, status e observações.
- Resumo por paciente com métricas por status.
- Tema claro/escuro.
- Layout responsivo para desktop e mobile.
