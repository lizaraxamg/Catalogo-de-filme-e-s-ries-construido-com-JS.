// ===============================================
// 1. CRIAÇÃO DO ARRAY DE OBJETOS (Estrutura Aninhada)
// ===============================================
const catalogoStreaming = [
  {
    id: 101,
    titulo: "Aventura nas Galáxias",
    tipo: "Filme",
    genero: ["Ficção Científica", "Ação"],
    ano: 2023,
    notaMedia: 8.9,
    duracao: 150, // Em minutos
    elenco: ["Protagonista A", "Co-Estrela B"],
    disponivel: true
  },
  {
    id: 202,
    titulo: "O Mistério da Ilha",
    tipo: "Série",
    genero: ["Suspense", "Drama"],
    ano: 2020,
    notaMedia: 9.1,
    temporadas: 3,
    elenco: ["Ator Principal X", "Atriz Y"],
    disponivel: true
  },
  {
    id: 303,
    titulo: "Comédia sem Limites",
    tipo: "Filme",
    genero: ["Comédia"],
    ano: 2018,
    notaMedia: 6.5,
    duracao: 90,
    elenco: ["Comediante Z"],
    disponivel: false // Indisponível (fora de catálogo temporariamente)
  },
  {
    id: 404,
    titulo: "Sinfonia de Dragões",
    tipo: "Série",
    genero: ["Fantasia", "Aventura"],
    ano: 2024,
    notaMedia: 9.5,
    temporadas: 1,
    elenco: ["Estrela D", "Co-Estrela E"],
    disponivel: true
  }
];

console.log("--- 1. CATÁLOGO INICIAL ---");
console.log(catalogoStreaming);

// ===============================================
// 2. MANIPULAÇÃO COM MAP (Transformação e Valor vs. Referência)
// ===============================================
// Objetivo: Criar um NOVO array, transformando a duração dos filmes para horas 
//           e adicionando uma tag de 'Alta Avaliação' para notas >= 9.0.
const catalogoTransformado = catalogoStreaming.map(item => {
  // Criação de um novo objeto para garantir Imutabilidade (boa prática)
  const novoItem = { ...item }; // CÓPIA POR VALOR das propriedades

  if (novoItem.tipo === "Filme") {
    const horas = (novoItem.duracao / 60).toFixed(1);
    novoItem.duracaoFormatada = `${horas}h`;
  } else {
    novoItem.duracaoFormatada = `${novoItem.temporadas} temp.`;
  }
  
  // Adiciona uma nova propriedade baseada no valor
  novoItem.tagAvaliacao = novoItem.notaMedia >= 9.0 ? '🌟 Alta Avaliação' : 'Padrão';

  return novoItem;
});

console.log("\n--- 2. MAP: CATÁLOGO TRANSFORMADO ---");
console.log(catalogoTransformado.map(item => ({
    titulo: item.titulo, 
    formatado: item.duracaoFormatada, 
    tag: item.tagAvaliacao
})));


// ===============================================
// 3. MANIPULAÇÃO COM FILTER (Filtragem)
// ===============================================
// Objetivo: Encontrar séries (tipo: 'Série') que sejam de Gênero 'Fantasia'
//           e que estejam disponíveis.
const resultadoFiltrado = catalogoStreaming.filter(item => {
  const eSerie = item.tipo === "Série";
  const eFantasia = item.genero.includes("Fantasia"); // Usa includes devido ao Array aninhado
  const estaDisponivel = item.disponivel;
  
  return eSerie && eFantasia && estaDisponivel;
});

console.log("\n--- 3. FILTER: SÉRIES DE FANTASIA DISPONÍVEIS ---");
console.log(resultadoFiltrado.map(item => item.titulo));


// ===============================================
// 4. MANIPULAÇÃO COM REDUCE (Agregação de Dados)
// ===============================================
// Objetivo: Calcular a MÉDIA de NOTAS de todos os títulos DISPONÍVEIS.
const somaNotas = catalogoStreaming.reduce((acumulador, item) => {
    if (item.disponivel) {
        // Acumula a soma das notas apenas dos itens disponíveis
        return acumulador + item.notaMedia;
    }
    return acumulador;
}, 0); // Valor inicial: 0 (para a soma)

const titulosDisponiveis = catalogoStreaming.filter(item => item.disponivel).length;

const mediaGeralDisponivel = titulosDisponiveis > 0 ? (somaNotas / titulosDisponiveis).toFixed(2) : 0;

console.log("\n--- 4. REDUCE: MÉDIA DE NOTAS DOS TÍTULOS DISPONÍVEIS ---");
console.log(`Soma Total das Notas: ${somaNotas.toFixed(2)}`);
console.log(`Total de Títulos Disponíveis: ${titulosDisponiveis}`);
console.log(`Média Geral de Avaliação: ${mediaGeralDisponivel}`);


// ===============================================
// 5. REFORÇO: DIFERENÇA ENTRE VALOR E REFERÊNCIA
// ===============================================
// Demonstração: Ao obter um objeto do array e modificá-lo, o array original é afetado
console.log("\n--- 5. REFORÇO: VALOR vs. REFERÊNCIA ---");

// 5a. Atribuição de Referência (aponta para o mesmo objeto na memória)
const filmeAntigo = catalogoStreaming[2]; 
console.log(`Original antes da mudança: ${catalogoStreaming[2].disponivel}`);

// 5b. MUDANÇA: A alteração afeta o objeto no array original!
filmeAntigo.disponivel = true; 
filmeAntigo.notaMedia = 8.0;

console.log(`Original DEPOIS da mudança: ${catalogoStreaming[2].disponivel}`); 
console.log(`Nota Original Atualizada (REFERÊNCIA): ${catalogoStreaming[2].notaMedia}`);

// 5c. Se tivéssemos usado o MAP (item 2), o array original estaria intacto.