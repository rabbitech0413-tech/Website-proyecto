// =====================================================
// BANCO DE PALABRAS POR CATEGORÍA
// =====================================================

const categorias = {
  colores: {
    nombre:  "Colores",
    emoji:   "🎨",
    clase:   "badge-colores",
    palabras: [
      { espanol: "Rojo",      ingles: "Red"       },
      { espanol: "Azul",      ingles: "Blue"      },
      { espanol: "Verde",     ingles: "Green"     },
      { espanol: "Amarillo",  ingles: "Yellow"    },
      { espanol: "Naranja",   ingles: "Orange"    },
      { espanol: "Morado",    ingles: "Purple"    },
      { espanol: "Rosa",      ingles: "Pink"      },
      { espanol: "Blanco",    ingles: "White"     },
      { espanol: "Negro",     ingles: "Black"     },
      { espanol: "Gris",      ingles: "Gray"      },
      { espanol: "Marrón",    ingles: "Brown"     },
      { espanol: "Turquesa",  ingles: "Turquoise" },
      { espanol: "Dorado",    ingles: "Golden"    },
      { espanol: "Plateado",  ingles: "Silver"    },
      { espanol: "Beige",     ingles: "Beige"     }
    ]
  },

  animales: {
    nombre:  "Animales",
    emoji:   "🐾",
    clase:   "badge-animales",
    palabras: [
      { espanol: "Perro",      ingles: "Dog"      },
      { espanol: "Gato",       ingles: "Cat"      },
      { espanol: "Caballo",    ingles: "Horse"    },
      { espanol: "Vaca",       ingles: "Cow"      },
      { espanol: "Cerdo",      ingles: "Pig"      },
      { espanol: "Pollo",      ingles: "Chicken"  },
      { espanol: "Pájaro",     ingles: "Bird"     },
      { espanol: "Pez",        ingles: "Fish"     },
      { espanol: "León",       ingles: "Lion"     },
      { espanol: "Tigre",      ingles: "Tiger"    },
      { espanol: "Elefante",   ingles: "Elephant" },
      { espanol: "Mono",       ingles: "Monkey"   },
      { espanol: "Serpiente",  ingles: "Snake"    },
      { espanol: "Conejo",     ingles: "Rabbit"   },
      { espanol: "Rana",       ingles: "Frog"     }
    ]
  },

  comida: {
    nombre:  "Comida",
    emoji:   "🍕",
    clase:   "badge-comida",
    palabras: [
      { espanol: "Manzana",   ingles: "Apple"      },
      { espanol: "Pan",       ingles: "Bread"      },
      { espanol: "Leche",     ingles: "Milk"       },
      { espanol: "Huevo",     ingles: "Egg"        },
      { espanol: "Arroz",     ingles: "Rice"       },
      { espanol: "Carne",     ingles: "Meat"       },
      { espanol: "Pescado",   ingles: "Fish"       },
      { espanol: "Queso",     ingles: "Cheese"     },
      { espanol: "Tomate",    ingles: "Tomato"     },
      { espanol: "Cebolla",   ingles: "Onion"      },
      { espanol: "Plátano",   ingles: "Banana"     },
      { espanol: "Fresa",     ingles: "Strawberry" },
      { espanol: "Zanahoria", ingles: "Carrot"     },
      { espanol: "Sopa",      ingles: "Soup"       },
      { espanol: "Pastel",    ingles: "Cake"       }
    ]
  },

  ropa: {
    nombre:  "Ropa",
    emoji:   "👔",
    clase:   "badge-ropa",
    palabras: [
      { espanol: "Camisa",        ingles: "Shirt"      },
      { espanol: "Pantalón",      ingles: "Pants"      },
      { espanol: "Zapatos",       ingles: "Shoes"      },
      { espanol: "Calcetines",    ingles: "Socks"      },
      { espanol: "Vestido",       ingles: "Dress"      },
      { espanol: "Falda",         ingles: "Skirt"      },
      { espanol: "Chaqueta",      ingles: "Jacket"     },
      { espanol: "Sombrero",      ingles: "Hat"        },
      { espanol: "Cinturón",      ingles: "Belt"       },
      { espanol: "Bolso",         ingles: "Bag"        },
      { espanol: "Bufanda",       ingles: "Scarf"      },
      { espanol: "Guantes",       ingles: "Gloves"     },
      { espanol: "Abrigo",        ingles: "Coat"       },
      { espanol: "Corbata",       ingles: "Tie"        },
      { espanol: "Pijama",        ingles: "Pajamas"    }
    ]
  }
};

// =====================================================
// ESTADO GLOBAL DE LA SESIÓN
// =====================================================

let categoriasSeleccionadas = new Set(); // Categorías que el usuario eligió
let mazo        = [];    // Palabras mezcladas para esta sesión
let indiceActual = 0;
let correctas    = 0;
let incorrectas  = 0;
let estaVolteada = false;

// =====================================================
// REFERENCIAS AL DOM
// =====================================================

// Pantallas
const pantallaCategoriasEl = document.getElementById('pantalla-categorias');
const pantallaJuegoEl      = document.getElementById('pantalla-juego');
const pantallaResultados   = document.getElementById('resultados');

// Selección de categorías
const categoriaCards  = document.querySelectorAll('.categoria-card');
const btnTodas        = document.getElementById('btn-todas');
const btnJugar        = document.getElementById('btn-jugar');
const avisoSeleccion  = document.getElementById('aviso-seleccion');

// Juego
const tarjeta           = document.getElementById('tarjeta');
const palabraEspanol    = document.getElementById('palabra-espanol');
const palabraIngles     = document.getElementById('palabra-ingles');
const badgeFrente       = document.getElementById('badge-frente');
const badgeAtras        = document.getElementById('badge-atras');
const botones           = document.getElementById('botones');
const btnSi             = document.getElementById('btn-si');
const btnNo             = document.getElementById('btn-no');
const contadorCorrecto  = document.getElementById('contador-correcto');
const contadorIncorrecto= document.getElementById('contador-incorrecto');
const contadorActual    = document.getElementById('contador-actual');
const contadorTotal     = document.getElementById('contador-total');
const badgesActivos     = document.getElementById('badges-activos');
const btnVolver         = document.getElementById('btn-volver');

// Resultados
const resultadoCorrecto   = document.getElementById('resultado-correcto');
const resultadoIncorrecto = document.getElementById('resultado-incorrecto');
const resultadoMensaje    = document.getElementById('resultado-mensaje');
const btnReiniciar        = document.getElementById('btn-reiniciar');
const btnACategorias      = document.getElementById('btn-a-categorias');

// =====================================================
// LÓGICA: SELECCIÓN DE CATEGORÍAS
// =====================================================

// Alternar selección al hacer clic en una tarjeta de categoría
categoriaCards.forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.categoria;

    if (categoriasSeleccionadas.has(cat)) {
      categoriasSeleccionadas.delete(cat);
      card.classList.remove('seleccionada');
    } else {
      categoriasSeleccionadas.add(cat);
      card.classList.add('seleccionada');
    }

    actualizarBotonJugar();
  });
});

// Botón "Seleccionar todas"
btnTodas.addEventListener('click', () => {
  const todasSeleccionadas = categoriasSeleccionadas.size === categoriaCards.length;

  if (todasSeleccionadas) {
    // Si ya están todas, deseleccionar todo
    categoriasSeleccionadas.clear();
    categoriaCards.forEach(c => c.classList.remove('seleccionada'));
    btnTodas.textContent = 'Seleccionar todas';
  } else {
    // Seleccionar todas
    categoriaCards.forEach(c => {
      categoriasSeleccionadas.add(c.dataset.categoria);
      c.classList.add('seleccionada');
    });
    btnTodas.textContent = 'Deseleccionar todas';
  }

  actualizarBotonJugar();
});

// Habilitar/deshabilitar el botón de jugar según la selección
function actualizarBotonJugar() {
  const total = contarPalabrasSeleccionadas();
  if (categoriasSeleccionadas.size > 0) {
    btnJugar.disabled = false;
    avisoSeleccion.textContent = `${total} palabras seleccionadas`;
  } else {
    btnJugar.disabled = true;
    avisoSeleccion.textContent = '';
  }

  // Actualizar texto del botón "todas"
  if (categoriasSeleccionadas.size === categoriaCards.length) {
    btnTodas.textContent = 'Deseleccionar todas';
  } else {
    btnTodas.textContent = 'Seleccionar todas';
  }
}

// Contar palabras totales de las categorías seleccionadas
function contarPalabrasSeleccionadas() {
  let total = 0;
  categoriasSeleccionadas.forEach(cat => {
    total += categorias[cat].palabras.length;
  });
  return total;
}

// =====================================================
// LÓGICA: INICIO DEL JUEGO
// =====================================================

btnJugar.addEventListener('click', iniciarJuego);

function iniciarJuego() {
  // Construir el mazo con las palabras de las categorías seleccionadas
  // Cada palabra lleva el nombre de su categoría para mostrar el badge
  let todasLasPalabras = [];
  categoriasSeleccionadas.forEach(cat => {
    const palabrasConCategoria = categorias[cat].palabras.map(p => ({
      ...p,
      categoria: cat
    }));
    todasLasPalabras = todasLasPalabras.concat(palabrasConCategoria);
  });

  mazo         = mezclarMazo(todasLasPalabras);
  indiceActual = 0;
  correctas    = 0;
  incorrectas  = 0;

  // Actualizar contadores en la UI
  contadorCorrecto.textContent    = 0;
  contadorIncorrecto.textContent  = 0;
  contadorTotal.textContent       = mazo.length;

  // Mostrar badges de categorías activas en la barra
  badgesActivos.innerHTML = '';
  categoriasSeleccionadas.forEach(cat => {
    const badge = document.createElement('span');
    badge.className = `badge ${categorias[cat].clase}`;
    badge.textContent = `${categorias[cat].emoji} ${categorias[cat].nombre}`;
    badgesActivos.appendChild(badge);
  });

  // Cambiar a la pantalla de juego
  pantallaCategoriasEl.style.display = 'none';
  pantallaJuegoEl.style.display      = 'flex';

  mostrarTarjeta();
}

// =====================================================
// LÓGICA: JUEGO DE TARJETAS
// =====================================================

// Mezclar el mazo usando el algoritmo Fisher-Yates
function mezclarMazo(arreglo) {
  const copia = [...arreglo];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Mostrar la tarjeta actual
function mostrarTarjeta() {
  const actual = mazo[indiceActual];

  // Asegurar que la tarjeta esté del lado del español
  tarjeta.classList.remove('volteada');
  estaVolteada = false;

  // Cargar los textos
  palabraEspanol.textContent = actual.espanol;
  palabraIngles.textContent  = actual.ingles;

  // Mostrar el badge de categoría en frente y atrás
  const cat   = categorias[actual.categoria];
  const badge = `${cat.emoji} ${cat.nombre}`;
  badgeFrente.textContent = badge;
  badgeAtras.textContent  = badge;
  badgeFrente.className   = `badge-categoria ${cat.clase}`;
  badgeAtras.className    = `badge-categoria badge-atras ${cat.clase}`;

  // Ocultar botones hasta que se voltee
  botones.style.display = 'none';

  // Actualizar progreso
  contadorActual.textContent = indiceActual + 1;
}

// Voltear la tarjeta al hacer clic
function voltearTarjeta() {
  if (estaVolteada) return;

  tarjeta.classList.add('volteada');
  estaVolteada = true;
  botones.style.display = 'flex';
}

// Registrar respuesta y avanzar
function registrarRespuesta(acerto) {
  if (acerto) {
    correctas++;
    contadorCorrecto.textContent = correctas;
  } else {
    incorrectas++;
    contadorIncorrecto.textContent = incorrectas;
  }

  indiceActual++;

  if (indiceActual < mazo.length) {
    setTimeout(mostrarTarjeta, 300);
  } else {
    setTimeout(mostrarResultados, 300);
  }
}

// =====================================================
// LÓGICA: RESULTADOS
// =====================================================

function mostrarResultados() {
  resultadoCorrecto.textContent   = correctas;
  resultadoIncorrecto.textContent = incorrectas;

  const porcentaje = Math.round((correctas / mazo.length) * 100);

  if (porcentaje === 100) {
    resultadoMensaje.textContent = '¡Perfecto! ¡Conoces todas las palabras! 🏆';
  } else if (porcentaje >= 70) {
    resultadoMensaje.textContent = `¡Muy bien! Acertaste el ${porcentaje}% de las palabras. 🌟`;
  } else if (porcentaje >= 40) {
    resultadoMensaje.textContent = `¡Buen intento! Acertaste el ${porcentaje}%. ¡Sigue practicando! 💪`;
  } else {
    resultadoMensaje.textContent = `Acertaste el ${porcentaje}%. ¡La práctica hace al maestro! 📚`;
  }

  pantallaResultados.style.display = 'flex';
}

// Repetir la misma sesión con las mismas categorías
btnReiniciar.addEventListener('click', () => {
  pantallaResultados.style.display = 'none';
  iniciarJuego();
});

// Volver a elegir categorías desde resultados
btnACategorias.addEventListener('click', volverACategorias);

// Volver a la pantalla de categorías desde el juego
btnVolver.addEventListener('click', volverACategorias);

function volverACategorias() {
  pantallaResultados.style.display   = 'none';
  pantallaJuegoEl.style.display      = 'none';
  pantallaCategoriasEl.style.display = 'flex';
}

// =====================================================
// EVENTOS DE LA TARJETA
// =====================================================

tarjeta.addEventListener('click', voltearTarjeta);
btnSi.addEventListener('click',  () => registrarRespuesta(true));
btnNo.addEventListener('click',  () => registrarRespuesta(false));
