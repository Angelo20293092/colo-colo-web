const jugadores = [
  {
    nombre: "Arturo Vidal",
    posicion: "Mediocampista"
  },
  {
    nombre: "Esteban Paredes",
    posicion: "Delantero"
  },
  {
    nombre: "Marcelo Barticciotto",
    posicion: "Extremo"
  }
];

const contenedor = document.querySelector("#contenedor-jugadores");
const listaFavoritos = document.querySelector("#lista-favoritos");
function mostrarJugadores(lista) {

  contenedor.innerHTML = "";

  lista.forEach(jugador => {

    contenedor.innerHTML += `
      <div class="card">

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