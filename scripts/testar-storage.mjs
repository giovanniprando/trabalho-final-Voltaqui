// Testes de regras de negócio sem instalar bibliotecas (Node 22.15+).
import { registerHooks } from 'node:module'
import assert from 'node:assert/strict'
import { test, beforeEach } from 'node:test'

// O Vite resolve imports sem extensão; o Node puro precisa desta adaptação.
registerHooks({ resolve(specifier, context, next) {
  try { return next(specifier, context) }
  catch (erro) {
    if (erro.code !== 'ERR_MODULE_NOT_FOUND' || !specifier.startsWith('.')) throw erro
    return next(`${specifier}.js`, context)
  }
} })

function memoria() {
  const dados = new Map()
  return {
    getItem: (chave) => dados.get(chave) ?? null,
    setItem: (chave, valor) => dados.set(chave, String(valor)),
    removeItem: (chave) => dados.delete(chave),
    clear: () => dados.clear(),
  }
}
globalThis.localStorage = memoria()
globalThis.sessionStorage = memoria()
const s = await import('../src/services/storage.js')
beforeEach(() => { localStorage.clear(); sessionStorage.clear(); s.inicializarDados() })

function novo() {
  return s.criarAchado({ categoria: 'outros', descricao: 'Objeto de teste', detalheOculto: 'Detalhe de teste', local: 'Cantina', dataEncontrado: '2026-11-01' })
}
function pedir(a, alunoId) {
  return s.criarSolicitacao({ achadoId: a.id, alunoId, alunoNome: alunoId, descricaoDono: 'Detalhe de teste' })
}
function status(a) { return s.listarAchados().find(x => x.id === a.id).status }

test('inicialização cria sete achados e quatro solicitações', () => {
  assert.equal(s.listarAchados().length, 7); assert.equal(s.listarSolicitacoes().length, 4)
})
test('não permite pedir duas vezes pelo mesmo aluno', () => {
  const a = novo(); assert.ok(pedir(a, 'aluno1')); assert.equal(pedir(a, 'aluno1'), null); assert.equal(status(a), 'em_analise')
})
test('aprovação recusa concorrentes e bloqueia novos pedidos', () => {
  const a = novo(); const p = pedir(a, 'aluno1'); const q = pedir(a, 'aluno2');
  assert.equal(s.aprovarSolicitacao(p.id).status, 'aprovada'); assert.equal(s.listarSolicitacoes().find(x => x.id === q.id).status, 'recusada');
  assert.equal(s.aprovarSolicitacao(q.id), null); assert.equal(pedir(a, 'aluno3'), null)
})
test('última recusa devolve o achado à disponibilidade', () => {
  const a = novo(); const p = pedir(a, 'aluno1'); const q = pedir(a, 'aluno2');
  s.recusarSolicitacao(p.id); assert.equal(status(a), 'em_analise'); s.recusarSolicitacao(q.id); assert.equal(status(a), 'disponivel');
})
test('só devolve após aprovação e não regrava uma devolução', () => {
  const a = novo(); const p = pedir(a, 'aluno1'); assert.equal(s.marcarDevolvido(a.id), null);
  s.aprovarSolicitacao(p.id); const d = s.marcarDevolvido(a.id); assert.equal(d.status, 'devolvido');
  assert.equal(s.marcarDevolvido(a.id), null); assert.equal(s.listarAchados().find(x => x.id === a.id).devolvidoEm, d.devolvidoEm);
})
test('exclusão remove solicitações e número não é reutilizado após restaurar', () => {
  const a = novo(); pedir(a, 'aluno1'); s.excluirAchado(a.id); assert.ok(!s.listarSolicitacoes().some(x => x.achadoId === a.id));
  s.restaurarExemplos(); assert.ok(novo().numero > a.numero)
})
test('tema persiste e não lança exceção quando o armazenamento falha', () => {
  s.salvarTema('escuro'); assert.equal(s.lerTema(), 'escuro');
  const original = localStorage.setItem; localStorage.setItem = () => { throw new Error('bloqueado') };
  try { assert.doesNotThrow(() => s.salvarTema('claro')) } finally { localStorage.setItem = original }
})
test('notificações toleram leitura nula', () => {
  localStorage.setItem('voltaqui:notificacoesLidas', 'null'); assert.equal(s.lerUltimaLeitura('aluno1'), null)
})
test('sessão pode ser criada e removida', () => {
  s.salvarSessao({id: 'aluno1', perfil: 'aluno'}); assert.equal(s.lerSessao().id, 'aluno1'); s.limparSessao(); assert.equal(s.lerSessao(), null)
})
