'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function analisar({modelo,opcoes}) {
  exigir(texto(modelo) && opcoes && typeof opcoes === 'object', 'Informe um modelo e opções.');
  const padrao = /\{\{\s*([\p{L}\d_]+)\s*\}\}/gu;
  const nomes = [...new Set(Array.from(modelo.matchAll(padrao), m => m[1]))];
  exigir(!/[{}]/.test(modelo.replace(padrao,'')), 'Confira as chaves e use nomes sem espaços.');
  const campos = lista(nomes,'Variáveis',30).map(nome => {
    const valores = [...new Set(lista(opcoes[nome],nome))];
    exigir(valores.every(texto), 'As opções devem conter texto.');
    return [nome,valores];
  });
  const total = campos.reduce((n,[,valores]) => n * valores.length,1);
  exigir(total <= 1000, 'Limite de 1000 combinações.');
  let combinacoes = [{}];
  for (const [nome,valores] of campos) {
    combinacoes = combinacoes.flatMap(item => valores.map(v => ({...item,[nome]:v})));
  }
  let tamanho = 0;
  const linhas = combinacoes.map((campos,i) => {
    const frase = modelo.replace(padrao,(_,nome) => {
      tamanho += campos[nome].length;
      exigir(tamanho <= 2000000,'Reduza o tamanho da grade.');
      return campos[nome];
    });
    tamanho += modelo.replace(padrao,'').length;
    exigir(tamanho <= 2000000,'Reduza o tamanho da grade.');
    return [i + 1,frase];
  });
  return {
    indicadores:[['Prompts',total],['Variáveis',nomes.length],['Caracteres',tamanho]],
    barras:campos.slice(0,6).map(([nome,valores]) => [nome,valores.length]),
    colunas:['ID','Prompt'],linhas
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
