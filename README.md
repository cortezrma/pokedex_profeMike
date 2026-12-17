# Pokédex del Profe Mike

Una Pokédex gratis hecha de **módulos**. Cada apartado es un repo aparte: bajas los que quieras, los pegas en `modulos/` y aparecen.

## Módulos

| Módulo | Qué hace | Repo |
|---|---|---|
| 📖 Fichas | Busca cualquier Pokémon y mira su ficha | [pokedex-fichas](https://github.com/cortezrma/pokedex-fichas) |
| 🍀 Pokédex GO | Lleva la cuenta de tus Pokémon en GO (con suerte, shiny, 100% IVs…) | [pokedex-go](https://github.com/cortezrma/pokedex-go) |
| 🧩 Sudoku | Sudoku sin números: 9 Pokémon, uno de cada tipo, que tú eliges | [pokedex-sudoku](https://github.com/cortezrma/pokedex-sudoku) |
| ⚔️ Batalla de entrenadores | Juego para lives: el público tapea, crea su entrenador y pelea con 3 Pokémon | [pokedex-batalla](https://github.com/cortezrma/pokedex-batalla) |

## Instalar (Windows)

1. Descarga este repo (**Code → Download ZIP**), haz clic derecho en el ZIP → **Extraer todo**.
2. Doble clic en **`instalar.bat`**. Se instala en `%USERPROFILE%\PokedexProfeMike` y deja un acceso directo en tu escritorio.
   Si Windows avisa, toca **Más información → Ejecutar de todas formas**.
3. En la Pokédex, entra a **⬇ Descargar módulos**: toca **Descargar** y luego **Instalar**. Te da un comando para pegar en PowerShell, o usa el `instalar.bat` que trae cada módulo.

¿Celular o Mac? Úsala en línea: https://cortezrma.github.io/pokedex_profeMike/

## Hacer un módulo

Un módulo es una carpeta con su página (`index.html`), un `instalar.bat` (copia el de cualquier módulo y cambia `MODULO`) y un archivo `modulo.js`:

```js
Pokedex.registrar({
  nombre: "Mi módulo",
  icono: "🧩",
  descripcion: "Qué hace, en una línea.",
  version: "1.0",
  abrir: "index.html",
});
```

Si no está en la lista oficial (`catalogo.js`), escribe el nombre de su carpeta en la pantalla de inicio de la Pokédex.

## Apoya al creador

Es gratis y lo seguirá siendo. Si te sirve, puedes invitarme un café en [Ko-fi](https://ko-fi.com/profemike) ☕

## Aviso

Proyecto de fans, gratis y sin fines de lucro. No está afiliado con Nintendo, Game Freak, The Pokémon Company ni Niantic. Pokémon y sus nombres son marcas de sus dueños.

El código está bajo licencia MIT (ver `LICENSE`).
