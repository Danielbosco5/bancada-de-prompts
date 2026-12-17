# Bancada de Prompts

Gere uma grade de prompts para testar a mesma tarefa com públicos, temas e formatos diferentes.

[**Abrir demonstração**](https://danielbosco5.github.io/bancada-de-prompts/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Coloque variáveis entre chaves duplas no modelo. Liste os valores de cada variável em opcoes. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Prompts | 8
Variáveis | 3
Caracteres | 712

## Como funciona

A ferramenta calcula o produto cartesiano dos valores distintos de cada campo. Campos repetidos usam a mesma escolha. Ela preserva a ordem das variáveis no modelo e recusa combinações acima de mil prompts ou dois milhões de caracteres.

O resultado contém os prompts prontos para uso. A geração de respostas fica a cargo do modelo que você escolher.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
