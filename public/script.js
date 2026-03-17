// Elementos do DOM
const formulario = document.getElementById('formulario');
const mensagem = document.getElementById('mensagem');
const listaRegistros = document.getElementById('lista-registros');

// Event Listener para envio do formulário
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const setor = document.getElementById('setor').value.trim();
  const tamanho_camisa = document.getElementById('tamanho_camisa').value.trim();

  // Validação básica
  if (!nome || !setor || !tamanho_camisa) {
    mostrarMensagem('Por favor, preencha todos os campos', 'erro');
    return;
  }

  try {
    const resposta = await fetch('/api/formulario', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nome,
        setor,
        tamanho_camisa
      })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      mostrarMensagem(dados.mensagem, 'sucesso');
      formulario.reset();
      carregarRegistros();
    } else {
      mostrarMensagem(dados.erro || 'Erro ao salvar formulário', 'erro');
    }
  } catch (erro) {
    console.error('Erro:', erro);
    mostrarMensagem('Erro ao conectar ao servidor', 'erro');
  }
});

// Função para carregar registros
async function carregarRegistros() {
  try {
    const resposta = await fetch('/api/formularios');
    const registros = await resposta.json();

    listaRegistros.innerHTML = '';

    if (registros.length === 0) {
      listaRegistros.innerHTML = '<div class="vazio">Nenhum registro salvo ainda</div>';
      return;
    }

    registros.forEach((registro) => {
      const elementoRegistro = criarElementoRegistro(registro);
      listaRegistros.appendChild(elementoRegistro);
    });
  } catch (erro) {
    console.error('Erro ao carregar registros:', erro);
    listaRegistros.innerHTML = '<div class="vazio">Erro ao carregar registros</div>';
  }
}

// Função para criar elemento do registro
function criarElementoRegistro(registro) {
  const div = document.createElement('div');
  div.className = 'registro';

  const data = new Date(registro.data_criacao);
  const dataFormatada = data.toLocaleDateString('pt-BR') + ' às ' + 
                        data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  div.innerHTML = `
    <div class="registro-titulo">${registro.nome}</div>
    <div class="registro-info">
      <span class="registro-label">Setor:</span> ${registro.setor}
    </div>
    <div class="registro-info">
      <span class="registro-label">Tamanho da Camisa:</span> ${registro.tamanho_camisa}
    </div>
    <div class="registro-data">${dataFormatada}</div>
    <button class="btn-deletar" onclick="deletarRegistro(${registro.id})">Deletar</button>
  `;

  return div;
}

// Função para deletar registro
async function deletarRegistro(id) {
  if (!confirm('Tem certeza que deseja deletar este registro?')) {
    return;
  }

  try {
    const resposta = await fetch(`/api/formulario/${id}`, {
      method: 'DELETE'
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      mostrarMensagem(dados.mensagem, 'sucesso');
      carregarRegistros();
    } else {
      mostrarMensagem(dados.erro || 'Erro ao deletar registro', 'erro');
    }
  } catch (erro) {
    console.error('Erro:', erro);
    mostrarMensagem('Erro ao conectar ao servidor', 'erro');
  }
}

// Função para mostrar mensagem
function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;

  // Esconder mensagem após 4 segundos
  setTimeout(() => {
    mensagem.textContent = '';
    mensagem.className = 'mensagem';
  }, 4000);
}

// Carregar registros ao abrir a página
window.addEventListener('DOMContentLoaded', () => {
  carregarRegistros();
});

// Recarregar registros a cada 5 segundos
setInterval(carregarRegistros, 5000);
