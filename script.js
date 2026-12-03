// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const campoCep = document.getElementById('campo-cep');
const mensagemStatus = document.getElementById('mensagem-status');
const campoLogradouro = document.getElementById('campo-logradouro');
const campoBairro = document.getElementById('campo-bairro');
const campoCidade = document.getElementById('campo-cidade');
const campoEstado = document.getElementById('campo-estado');
const campoNumero = document.getElementById('campo-numero');
 
// 2. ESCUTA DO EVENTO DE SUBMISSÃO (CLIQUE NO BOTÃO OU ENTER NO CAMPO)
form.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // Impede o recarregamento automático da página
  mensagemStatus.textContent = '';
  mensagemStatus.className = 'mensagem';
 
  // Sanitização: remove caracteres não numéricos (ex: traço ou espaço)
  const cepLimpo = campoCep.value.replace(/\D/g, '');
 
  if (cepLimpo.length !== 8) {
    exibirMensagem('O CEP informado deve conter exatamente 8 dígitos.', 'erro');
    limparCamposEndereco();
    return;
  }
 
  const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;
 
  try {
    exibirMensagem('Consultando CEP nos servidores...', 'carregando');
 
    // 1º await: Aguarda o servidor do ViaCEP conectar e responder cabeçalho HTTP
    const resposta = await fetch(url);
 
    // 2º await: Converte o texto JSON bruto em um Objeto JavaScript navegável
    const dados = await resposta.json();
 
    // Checagem defensiva: ViaCEP responde HTTP 200 com { erro: true } em falha
    if (dados.erro) {
      exibirMensagem('CEP não encontrado na base de dados nacional.', 'erro');
      limparCamposEndereco();
      return;
    }

        // Preenchimento dos dados retornados nos campos do formulário
    campoLogradouro.value = dados.logradouro;
    campoBairro.value = dados.bairro;
    campoCidade.value = dados.localidade;
    campoEstado.value = dados.uf;
 
    mensagemStatus.textContent = '';
    campoNumero.focus(); // Direciona o foco para o aluno preencher o número
 
  } catch (erro) {
    console.error('Falha de conexão com a API:', erro);
    exibirMensagem('Falha de conexão ao buscar o CEP. Verifique sua rede.', 'erro');
    limparCamposEndereco();
  }
});
 
function limparCamposEndereco() {
  campoLogradouro.value = '';
  campoBairro.value = '';
  campoCidade.value = '';
  campoEstado.value = '';
}
 
function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = `mensagem ${tipo}`;
}
