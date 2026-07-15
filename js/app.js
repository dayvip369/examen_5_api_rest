// 1. URL de la API
//En lugar de escribir siempre "https://www.themealdb.com/api/json/v1/1/search.php?f=a" se escribe API_BASE
//const significa que esa variable no puede cambiar. Por ejemplo const nombre = "Pedro"; esto es correcto. Pero esto produciría un error nombre = "Ana"; Porque una constante no puede modificarse.
const API_BASE = "https://www.themealdb.com/api/json/v1/1"; 

// 2. Obtener elementos del HTML
//El navegador convierte tu HTML en un objeto llamado DOM (Document Object Model). Se convierte en algo parecido a
/*
document
│
└── body
      │
      └── header
              │
              └── button

document representa toda la página.*/

//getElementById()...Busca un elemento mediante su atributo id.
const body = document.getElementById("body");
const results = document.getElementById("results");
const alphabet = document.getElementById("alphabet");

//querySelector() ...Busca usando selectores CSS. Por ejemplo document.querySelector("header") busca <header>
const header = document.querySelector("header");
const nav = document.querySelector("nav");
const dialog = document.getElementById("mealDialog");
const dialogContent = document.getElementById("dialogContent");

const themeBtn = document.getElementById("themeBtn");
const viewBtn = document.getElementById("viewBtn");
const closeDialog = document.getElementById("closeDialog");

// 3. Variables de estado
//let...A diferencia de const, una variable let sí puede cambiar. Ejemplo let numero = 5; numero = 10;
//localStorage. El navegador tiene una memoria muy pequeña llamada Local Storage. Por ejemplo: localStorage.setItem("nombre","Carlos"); Queda guardado.
//Después puedes recuperarlo. localStorage.getItem("nombre"); Resultado: Carlos Guarda datos incluso aunque cierres la página.
//Si nunca has abierto la página devuelve = null
//significa || = operador OR
//let x (currentView) = null || "grid";
//Resultado: Si la izquierda ("null") es falsa, usa la derecha ("grid"). Significa. Si existe una vista guardada úsala. Si no existe utiliza "grid".
let currentView = localStorage.getItem("view") || "grid";
let currentTheme = localStorage.getItem("theme") || "light";

// =========================
// 4. DOMContentLoaded. Aquí registra un evento.
// =========================
//addEventListener...Significa: Cuando ocurra algo (el usuario pulse el botón) ejecuta esta función ():
//Aquí el evento es "DOMContentLoaded" Significa: Todo el HTML ya está cargado. Entonces ejecuta createAlphabet();
//Después...applyTheme(currentTheme); Después...applyView(currentView); Después...loadMeals("a"); ...Todo esto ocurre automáticamente cuando la página termina de cargar.

document.addEventListener("DOMContentLoaded", () => {
  createAlphabet();
  applyTheme(currentTheme);
  applyView(currentView);
  loadMeals("a");
});

// =========================
// 5. Crear el alfabeto...A-Z 
// =========================
//split() = Convierte un texto en un array. Antes "ABC" Después ["A","B","C"]
function createAlphabet() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
//forEach() = Recorre un array. Primera vuelta: letter="A" Segunda: letter="B" Tercera: letter="C"...Hasta terminar
//createElement("button"); = Después crea un botón..Eso crea <button></button>...Todavía no aparece en pantalla. Solo existe en memoria (const btn)
//btn.textContent = letter; = Si la letra es "A" el botón pasa a ser <button>A</button>
  letters.forEach(letter => {
    const btn = document.createElement("button");
    btn.textContent = letter;
//ahora ponle al boton clases de Tailwind:
    btn.className = "px-2 py-1 rounded text-sm transition";
//btn.addEventListener("click",()=>{ = Cada botón tendrá su propio evento. Si haces clic sobre la B ejecutará: loadMeals("b")
    btn.addEventListener("click", () => {
      loadMeals(letter.toLowerCase());
    });
//En tu HTML tienes esto: <div id="alphabet"></div> Cuando la página carga, ese <div> está vacío. No hay botones.
//La función appendChild() = "Añade este elemento como hijo dentro del otro elemento."
//hace que el HTML pase de esto: 
//<div id="alphabet"></div> 
// a esto: 
// <div id="alphabet"><button>A</button> </div>
    alphabet.appendChild(btn);
  });
}

// =========================
// 6. Cargar comidas...API
// =========================
//letter = Imagina que has pulsado el botón A. Entonces se ejecuta: loadMeals("a");

//async = Una petición a Internet tarda tiempo. Mientras espera, JavaScript no debe quedarse bloqueado. Por eso la función es asíncrona.
//fetch() = Es como escribir esa dirección en el navegador. La API responde con JSON.
//await = Significa Espera hasta recibir la respuesta.
//API_BASE = vale exactamente: https://www.themealdb.com/api/json/v1/1
//${letter} = vale exactamente: letter = "a"
//`${API_BASE}/search.php?f=${letter}`
//Sustituyendo todo: `${API_BASE}/search.php?f=${letter}`
//Sustituimos primero API_BASE: https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}
//Ahora sustituimos letter: https://www.themealdb.com/api/json/v1/1/search.php?f=a
//Esa es la URL que recibe fetch().
//¿Qué significa ?f=?
//significa: Busca todas las comidas cuya primera letra (f de first letter) sea a.
//¿Por qué no escribir la URL completa? Pero solo serviría para la letra A.

//res.json() = Convierte el JSON en un objeto JavaScript.

async function loadMeals(letter) {
  try {
    const res = await fetch(`${API_BASE}/search.php?f=${letter}`);

    if (!res.ok) {
      throw new Error("Error al obtener las recetas");
    }

    const data = await res.json();
    renderMeals(data.meals || []);

  } catch (error) {
    console.error(error);
    results.innerHTML = "<p>Error al cargar las recetas.</p>";
  }
}


// [] = La API no siempre encuentra resultados.  {meals: null} ...Supón que buscas una letra para la que no existen recetas.
// || El operador || significa: Si la parte de la izquierda es válida, úsala. Si no lo es, usa la de la derecha.
//data.meals = significa: Dame la propiedad meals del objeto data (letra por letra). Y devuelve: un array de recetas. 
//Visualmente sería:
/*
data
│
└── meals
      │
      ├── receta 1
      ├── receta 2
      └── receta 3
      */

/*meals = [
   {
      idMeal: "52771",
      strMeal: "Spicy Arrabiata Penne",
      strMealThumb: "imagen1.jpg"
   },
   {
      idMeal: "52893",
      strMeal: "Apple Frangipan Tart",
      strMealThumb: "imagen2.jpg"
   }
] */


// renderMeals = Si la API devuelve recetas, pásalas a renderMeals()
 

// =========================
// 7. Mostrar las comidas...RENDER
// =========================
//results.innerHTML = "" ...Primero limpia el contenedor. Si había recetas desaparecen.
//if (!meals.length) = Después comprueba si el array está vacío. si (if) meals = []; ...[].length...vale = 0, Entonces !0 es true... y muestra <p>Sin resultados</p>
function renderMeals(meals) {
  results.innerHTML = "";
 
  if (!meals.length) {
    results.innerHTML = `
      <p class="text-center col-span-full">Sin resultados</p>
    `;
    return;
  }
//meals.forEach(meal => { ...Si sí hay recetas:
//Va una por una. Crea una tarjeta.
  meals.forEach(meal => {
    const card = document.createElement("div");
//Si estamos (currentView) en galería: pone clases como: rounded, shadow, hover sino ...
    let base;

if (currentView === "grid") {
  base = "rounded-xl shadow hover:scale-105 transition cursor-pointer overflow-hidden";
} else {
  base = "p-3 rounded shadow cursor-pointer flex gap-3 items-center";
}
    let theme;
//Esto es lo del tema
if (currentTheme === "dark") {
    theme = "bg-gray-800 text-white";
} else {
    theme = "bg-white text-gray-900";
}  
//card.className = `${base} ${theme}` = Aquí junta las dos variables. ...Y el <div> pasa a ser: p. ej. <div class="rounded shadow bg-white text-black"></div>
    card.className = `${base} ${theme}`;

//innerHTML significa: "Todo lo que escriba aquí será el contenido del div." Empieza vacío. <div> </div>..Después del innerHTML pasa a tener contenido.
/*meals = [
   {
      idMeal: "52771",
      strMeal: "Spicy Arrabiata Penne",
      strMealThumb: "imagen1.jpg"
   },*/
    card.innerHTML = `
      <img src="${meal.strMealThumb}"
        class="${
          currentView === "grid"
            ? "w-full h-40 object-cover"
            : "w-20 h-20 object-cover rounded"
        }">

      <h2 class="font-bold">${meal.strMeal}</h2>
    `;

    card.addEventListener("click", () => showMeal(meal.idMeal));

    results.appendChild(card);
  });
}

// =========================
// 8. Mostrar una receta...DIALOG DETALLE
// =========================
//async...significa que va a esperar una respuesta de Internet.
//function showMeal(id) { = declara una función llamada showMeal.
//parámetro llamado id. = Ese id(numero) identifica una receta concreta en la API. Así obtenemos una sola receta. C/ receta tiene un identificador único.
//lookup.php?i= Ahora ya no quieres una lista. Quieres esa receta concreta. Por eso llamas a: lookup.php?i ...i significa ID.


async function showMeal(id) {
  try {
    const res = await fetch(`${API_BASE}/lookup.php?i=${id}`);

    if (!res.ok) {
      throw new Error("Error al obtener la receta");
    }

    const data = await res.json();
    const meal = data.meals[0]; //data.meals es un array, pero como sólo hay una receta: es esa receta. //meal = contiene todo: meal.strMeal, meal.strArea, meal.strInstructions, meal.strIngredient1...
// Crear un array vacío para los ingredientes
    const ingredients = [];
//for (inicialización; condición; actualización) {  // instrucciones }
//let i = 1...Aquí se crea una variable llamada i. La i normalmente significa índice (index)
// ¿Por qué empieza en 1 y no en 0? Porque la API guarda los ingredientes así
//i <= 20...¿i es menor o igual que 20?...Si la respuesta es sí, entra al bucle. Sino, sal del bucle.
//¿Por qué hasta 20? Porque TheMealDB guarda los ingredientes así: 1-20
//i++ ...Es una forma abreviada de:  i = i + 1;

/*Por ejemplo una receta podría venir así: meal = {
    strIngredient1: "Chicken",
    strMeasure1: "500 g",...}*/
//Aquí aparece: template literals dentro de corchetes.
//meal[`strIngredient${i}`];...es exactamente igual que escribir: meal.strIngredient1...y esto devuelve: Chicken
//[`strMeasure${i}`];...lo mismo ocurre con cantidad
for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];

//if (ing && ing.trim()) {...comprobar que existe
//ing... Comprueba que esta presente, que no sea: null, undefined, ""
//ing.trim()...elimina espacios al principio y al final; "   pollo   " --> "pollo"
//push()...significa: Añade un elemento al final del array...y el array pasa de [] a [  "Chicken - 500 g"]
if (ing && ing.trim()) {
        ingredients.push(`${ing} - ${measure}`);
      }
    }    

//dialogContent.innerHTML ...innerHTML reemplaza el contenido de un elemento HTML...Crear el contenido del diálogo: Antes: <div id="dialogContent"></div>
//<h2>${meal.strMeal}</h2>...Titulo: Chicken Handi
//img = viene de aqui: strMealThumb
//meal...viene de "const meal" , es un array, que contine el id de una receta (id) = solo una imagen
/*meals = [dialog.showModal()
   {
      idMeal: "52771",
      strMeal: "Spicy Arrabiata Penne",
      strMealThumb: "imagen1.jpg"
   },*/
  //meal.strCategory ...es Chicken, sale Categoría: Chicken
  //meal.strArea...es India, sale Pais: india
  //map() recorre el array y transforma cada elemento. 
  ///let i = 1...variable llamada i. La i normalmente significa índice (index). y esta guardada en la "const ingredients = [];" = "p. ej. Chicken - 500 g"
  //<ul>
  //  <li><li>,
  //  <li><li>,
  //<ul>
  //join("")...
  //<ul>
  //  "<li><li>,
  //  <li><li>,"
  //<ul></ul>
  //meal.strInstructions...Mostrar instrucciones...viene de aqui: 
  /*meals = [
   {
      idMeal: "52771",
      strMeal: "Spicy Arrabiata Penne",
      strMealThumb: "imagen1.jpg"
   },*/
   //dialog.showModal();...Hasta ahora el <dialog> existía, pero estaba oculto. con showModal = el navegador lo abre como una ventana emergente.
  dialogContent.innerHTML = `
    <h2 class="text-2xl font-bold mb-2">${meal.strMeal}</h2>

    <img src="${meal.strMealThumb}" class="rounded mb-3"/>

    <p><strong>Categoría:</strong> ${meal.strCategory}</p>
    <p><strong>País:</strong> ${meal.strArea}</p>

    <h3 class="mt-3 font-bold">Ingredientes</h3>
    <ul class="list-disc ml-5">
      ${ingredients.map(i => `<li>${i}</li>`).join("")}
    </ul>

    <h3 class="mt-3 font-bold">Instrucciones</h3>
    <p class="text-sm">${meal.strInstructions}</p>
  `;

dialog.showModal();

  } catch (error) {
    console.error("Error:", error);

    dialogContent.innerHTML = `
      <h2 class="text-xl font-bold text-red-600">
        Error al cargar la receta
      </h2>
      <p>Inténtalo de nuevo más tarde.</p>
    `;

    dialog.showModal();
  }
}


// =========================
// 9. Cerrar diálogo...CLOSE DIALOG
// =========================
//Cuando pulsas el botón de cerrar: click ...se ejecuta: dialog.close(); que hace desaparecer la ventana.
closeDialog.addEventListener("click", () => {
  dialog.close();
});

// =========================
// 10. Cambiar tema...THEME
// =========================
//currentTheme = currentTheme === "light" ? "dark" : "light";...
//Si estabas en: light...pasas a ...dark ...Y si estabas en: dark ...pasas a light
// Esto utiliza el OPERADOR TERNARIO, que es una forma corta de escribir un if. Es equivalente a:
/*if (currentTheme === "light") {
    currentTheme = "dark";
} else {
    currentTheme = "light";
}*/
//localStorage.setItem("theme", currentTheme);...
//LocalStorage.setItem = Guardalo....Ahora el navegador recuerda el tema aunque cierres la página.
//currentTheme = currentTheme === "light" ? "dark" : "light";
themeBtn.addEventListener("click", () => {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  localStorage.setItem("theme", currentTheme);
//applyTheme().../Llama a la función () que cambia los colores.
//loadMeals("a");...vuelve a cargar las recetas para que las tarjetas se creen con las clases del nuevo tema. viene de arriba: async function loadMeals(letter) {...}
  applyTheme(currentTheme);
  loadMeals("a");
});

// 11. applyTheme()
//Lo primero que hace es obtener todos los botones del alfabeto:
//querySelectorAll() devuelve una colección de elementos. Por ejemplo: [botón A,...botón Z]
function applyTheme(theme) {
  const letterButtons = document.querySelectorAll("#alphabet button");
//Luego comprueba: Si el tema es oscuro, añade clases como:...y elimina las del tema claro.
//Después hace lo mismo con el <header>, el <nav>, el botón del tema, los botones de las letras y el <dialog>, de forma que todos cambien de apariencia.
  if (theme === "dark") {
    body.classList.add("bg-gray-900", "text-white");
    body.classList.remove("bg-gray-100", "text-gray-900");

    header.classList.remove("bg-orange-600");
    header.classList.add("bg-gray-800");

    nav.classList.remove("bg-white");
    nav.classList.add("bg-gray-800");

    themeBtn.textContent = "☀️ Tema";

    // LETRAS
    letterButtons.forEach(btn => {
      btn.classList.add("bg-gray-700", "text-white");
      btn.classList.remove("bg-gray-200", "text-gray-900");
    });

    // 🔥 DIALOG DARK + BORDER
    dialog.classList.add(
      "bg-gray-800",
      "text-white",
      "border",
      "border-gray-500"
    );
    dialog.classList.remove(
      "bg-white",
      "text-gray-900",
      "border-gray-300"
    );
//aqui cambiar al theme === "light"
  } else {
    body.classList.add("bg-gray-100", "text-gray-900");
    body.classList.remove("bg-gray-900", "text-white");

    header.classList.add("bg-orange-600");
    header.classList.remove("bg-gray-800");

    nav.classList.add("bg-white");
    nav.classList.remove("bg-gray-800");

    themeBtn.textContent = "🌙 Tema";

    // LETRAS
    letterButtons.forEach(btn => {
      btn.classList.add("bg-gray-200", "text-gray-900");
      btn.classList.remove("bg-gray-700", "text-white");
    });

    // 🔥 DIALOG LIGHT + BORDER
    dialog.classList.add(
      "bg-white",
      "text-gray-900",
      "border",
      "border-gray-300"
    );
    dialog.classList.remove(
      "bg-gray-800",
      "text-white",
      "border-gray-500"
    );
  }
}

// =========================
// 12. Cambiar vista...VIEW (LISTA / GALERÍA)
// =========================
//viewBtn.addEventListener("click", () => {...Cuando pulsas el boton (viewBtn) ocurre evento:
//otro operador ternario:
//Si estabas en: grid...pasas a ...list ...Y si estabas en: list ...pasas a grid
//LocalStorage.setItem = Guardalo....Ahora el navegador recuerda el tema aunque cierres la página.
viewBtn.addEventListener("click", () => {
  currentView = currentView === "grid" ? "list" : "grid";
  localStorage.setItem("view", currentView);
//applyTheme().../Llama a la función () que cambia los colores.
//loadMeals("a");...vuelve a cargar las recetas para que las tarjetas se creen con las clases del nuevo tema. viene de arriba: async function loadMeals(letter) {...}
  applyView(currentView);
  loadMeals("a");
});
// 13. applyView()
//Esta función solo modifica las clases del CONTENEDOR donde están las recetas. Si la vista es: "grid" se aplica: results.className = "grid grid-cols-1..." = Con estas clases de Tailwind, las tarjetas se distribuyen en varias columnas según el tamaño de la pantalla. Además cambia el texto del botón.
function applyView(view) {
  if (view === "grid") {
    results.className =
      "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6";

    viewBtn.textContent = "📋 Lista";
  } else {
    results.className = "flex flex-col gap-3";

    viewBtn.textContent = "🖼️ Galería";
  }
}


/*Flujo completo de la aplicación

Se carga el HTML
        │
        ▼
DOMContentLoaded
        │
        ▼
Se crean los botones A-Z
        │
        ▼
Se aplica el tema guardado
        │
        ▼
Se aplica la vista guardada
        │
        ▼
Se cargan las recetas con la letra "A"
        │
        ▼
renderMeals() crea una tarjeta por receta
        │
        ▼
El usuario pulsa una tarjeta
        │
        ▼
showMeal() consulta la API por ID
        │
        ▼
Se muestran ingredientes e instrucciones
        │
        ▼
dialog.showModal() 
*/