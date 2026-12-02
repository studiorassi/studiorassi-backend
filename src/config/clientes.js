// ============================================================
// PAINEL CENTRAL DE CLIENTES - SIMPLIFICADO
// ============================================================
// Para adicionar um novo cliente, basta criar um novo bloco abaixo.
// Sem banco de dados, sem criptografia. Direto ao ponto.

const CLIENTES = {
  // Login do cliente
  'cat_niver_faz1': {
    senha: 'princesinhacat',      // A senha exata que você quiser
    creditosIniciais: 100      // Quantos créditos ele começa
  },
  
  // Exemplo de como adicionar um próximo cliente depois:
  // 'joao_e_maria': {
  //   senha: 'casamento2026',
  //   creditosIniciais: 50
  // }
};

// ============================================================
// Controle de Créditos (Sistema Automático)
// ============================================================
const creditosAtuais = new Map();

module.exports = { CLIENTES, creditosAtuais };
