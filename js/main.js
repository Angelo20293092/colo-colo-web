const jugadores = [
  {
    nombre: "Arturo Vidal",
    posicion: "Mediocampista",
    imagen: "img/ArturoVidal.jpg"
  },

  {
    nombre: "Esteban Paredes",
    posicion: "Delantero",
    imagen: "img/EstebanParedes.jpg"
  },

  {
    nombre: "Marcelo Barticciotto",
    posicion: "Extremo",
    imagen: "img/MarceloBarticciotto.jpg"
  },

  {
    nombre: "Claudio Bravo",
    posicion: "Arquero",
    imagen: "img/ClaudioBravo.jpg"
  },

  {
    nombre: "Carlos Caszely",
    posicion: "Delantero",
    imagen: "img/CarlosCaszely.jpg"
  },

  {
    nombre: "Jaime Pizarro",
    posicion: "Mediocampista",
    imagen: "img/JaimePizarro.jpg"
  },

  {
    nombre: "Francisco Chamaco Valdés",
    posicion: "Mediocampista",
    imagen: "img/FranciscoChamacoValdez.jpg"
  }
];

const contenedor = document.querySelector("#contenedor-jugadores");
const listaFavoritos = document.querySelector("#lista-favoritos");
function mostrarJugadores(lista) {

  contenedor.innerHTML = "";

  lista.forEach(jugador => {

    contenedor.innerHTML += `
      <div class="card">

        <img src="${jugador.imagen}" alt="${jugador.nombre}">

        <h3>${jugador.nombre}</h3>

        <p>${jugador.posicion}</p>

        <button onclick="agregarFavorito('${jugador.nombre}')">
          Favorito
        </button>

      </div>
    `;
  });
}

mostrarJugadores(jugadores);

const buscador = document.querySelector("#buscador");

buscador.addEventListener("input", () => {

  const texto = buscador.value.toLowerCase();

  const filtrados = jugadores.filter(jugador =>
    jugador.nombre.toLowerCase().includes(texto)
  );

  mostrarJugadores(filtrados);
});

let favoritos = [];

function agregarFavorito(nombre) {

  if (!favoritos.includes(nombre)) {

    favoritos.push(nombre);

    listaFavoritos.innerHTML += `
      <li>${nombre}</li>
    `;

    alert(nombre + " agregado a favoritos");

  } else {

    alert("Este jugador ya está en favoritos");

  }
}