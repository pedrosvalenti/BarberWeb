// Checa login antes de tudo
const token = localStorage.getItem('token');
if (!token) {
  alert('Você precisa estar logado para acessar o painel.');
  window.location.href = '/login.html';
}

// Submeter agendamento
document.getElementById('formAgendamento').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  
  const res = await fetch('/painel/agendar', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  
  const msg = await res.text();
  alert(msg);
  e.target.reset();
  carregarAgendamentos();
});

// Submeter barbeiro
document.getElementById('formBarbeiro').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));

  const res = await fetch('/painel/barbeiro', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  const msg = await res.text();
  alert(msg);
  e.target.reset();
});

// Carregar agendamentos
async function carregarAgendamentos() {
  const res = await fetch('/painel/agendamentos');
  const ags = await res.json();
  const tabela = document.getElementById('tabelaAgendamentos');

  tabela.innerHTML = ags.map(a => {
    // Converte o formato da data (ex: "2025-10-25T03:00:00.000Z" → "25/10/2025")
    const dataFormatada = new Date(a.data).toLocaleDateString('pt-BR', {
      timeZone: 'UTC'
    });

    return `
      <tr class="border-t">
        <td class="p-2">${a.cliente_nome}</td>
        <td class="p-2">${dataFormatada}</td>
        <td class="p-2">${a.hora}</td>
        <td class="p-2">${a.servico}</td>
      </tr>
    `;
  }).join('');
}

// Logout
document.getElementById('logout').addEventListener('click', () => {
  localStorage.removeItem('token');
  window.location.href = '/login.html';
});

// Inicializa
carregarAgendamentos();
