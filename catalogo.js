// Módulos oficiales. La Pokédex busca cada uno en la carpeta modulos/ al abrir.
// carpeta: el nombre de la carpeta (también sirve si GitHub la bajó como "<carpeta>-main").
// web: dónde se puede usar en línea sin bajar nada. pronto: true = todavía no se publica (el botón dice "Muy pronto").
window.CATALOGO = [
  { carpeta: "pokedex-fichas", nombre: "Fichas", icono: "📖", color: "#3b82f6",
    descripcion: "Busca cualquier Pokémon y mira su ficha: tipos, altura, peso y región.",
    repo: "https://github.com/cortezrma/pokedex-fichas", web: "https://cortezrma.github.io/pokedex-fichas/" },
  { carpeta: "pokedex-go", nombre: "Pokédex GO", icono: "🍀", color: "#22c55e",
    descripcion: "Lleva la cuenta de tus Pokémon en GO: con suerte, shiny, oscuros, purificados y 100% IVs.",
    repo: "https://github.com/cortezrma/pokedex-go", web: "https://cortezrma.github.io/pokedex-go/" },
  { carpeta: "pokedex-sudoku", nombre: "Sudoku", icono: "🧩", color: "#f59e0b",
    descripcion: "Sudoku sin números: 9 Pokémon, uno de cada tipo, que tú eliges.",
    repo: "https://github.com/cortezrma/pokedex-sudoku", web: "https://cortezrma.github.io/pokedex-sudoku/" },
  { carpeta: "pokedex-batalla", nombre: "Batalla de entrenadores", icono: "⚔️", color: "#ef4444",
    descripcion: "Juego para lives: el público tapea, crea su entrenador de 16 bits y pelea con 3 Pokémon.",
    repo: "https://github.com/cortezrma/pokedex-batalla", web: "https://cortezrma.github.io/pokedex-batalla/" },
];
