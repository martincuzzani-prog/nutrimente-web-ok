// Datos para el explorador de órganos
const datosOrganos = {
  cerebro: {
    nombre: "🧠 Cerebro",
    malestar: "Niebla mental y falta de concentración.",
    solucion: "Sumar Omega-3 (nueces y semillas) para mejorar la conexión neuronal."
  },
  corazon: {
    nombre: "❤️ Corazón",
    malestar: "Ansiedad y palpitaciones.",
    solucion: "Magnesio (espinacas) y reducir el exceso de cafeína."
  },
  intestino: {
    nombre: "🌿 Intestino",
    malestar: "Inflamación y mal humor.",
    solucion: "Probióticos como el Kéfir para cuidar tu 'segundo cerebro'."
  },
  higado: {
    nombre: "⚖️ Hígado",
    malestar: "Digestión lenta y pesadez.",
    solucion: "Agua con limón y alimentos amargos como la rúcula."
  }
};

// Función para el Explorador
function infoOrgano(id) {
  const info = datosOrganos[id];
  document.getElementById('panel-vacio').style.display = 'none';
  const contenido = document.getElementById('panel-contenido');
  contenido.style.display = 'block';
  
  document.getElementById('organo-nombre').innerText = info.nombre;
  document.getElementById('organo-malestar').innerText = info.malestar;
  document.getElementById('organo-solucion').innerText = info.solucion;
}

// Datos para el Asistente Emocional
const consejos = {
  ansiedad: "Probá un puñado de almendras. Su magnesio ayuda a relajar el sistema nervioso.",
  cansancio: "Una banana con mantequilla de maní te dará energía estable.",
  estres: "Un cuadradito de chocolate negro (+70% cacao) ayuda a bajar el cortisol.",
  tristeza: "Alimentos con triptófano (como el huevo o palta) ayudan a producir serotonina."
};

function mostrarConsejo() {
  const val = document.getElementById('emocion').value;
  const res = document.getElementById('resultado');
  if (!val) {
    res.innerText = "Por favor, seleccioná una emoción.";
  } else {
    res.innerText = consejos[val];
  }
  res.style.display = 'block';
}