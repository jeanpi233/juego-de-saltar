// Obtener el canvas y el contexto
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Cargar imágenes
const imgFondo = new Image();
const imgNiño = new Image();
const imgPiedra = new Image();
const imgAgua = new Image();

imgFondo.src = "imagenes/fondo.jpg";
imgNiño.src = "imagenes/niño.png";
imgPiedra.src = "imagenes/piedra.png";
imgAgua.src = "imagenes/agua.png";

// Variables del juego
let niño = { x: 80, y: 300, width: 60, height: 60, dy: 0, jumping: false };
let piedra = { x: 400, y: 330, width: 70, height: 40 }; // roca
let gravedad = 0.5;
let enJuego = true;
let velocidad = 2; // velocidad moderada

// Detectar teclas
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !niño.jumping && enJuego) {
    niño.dy = -13; // salto un poco más alto
    niño.jumping = true;
  } else if (!enJuego && e.code === "Enter") {
    reiniciarJuego();
  }
});

// Dibujar fondo y agua
function dibujarFondo() {
  ctx.drawImage(imgFondo, 0, 0, canvas.width, canvas.height);
  ctx.drawImage(imgAgua, 0, 360, canvas.width, 50);
}

// Dibujar niño
function dibujarNiño() {
  ctx.drawImage(imgNiño, niño.x, niño.y, niño.width, niño.height);
}

// Dibujar piedra
function dibujarPiedra() {
  ctx.drawImage(imgPiedra, piedra.x, piedra.y, piedra.width, piedra.height);
}

// Actualizar lógica del juego
function actualizar() {
  if (!enJuego) return;

  niño.y += niño.dy;
  niño.dy += gravedad;

  // Evitar que caiga más abajo del agua
  if (niño.y + niño.height >= 360) {
    niño.y = 360 - niño.height;
    niño.dy = 0;
    niño.jumping = false;
  }

  // Mover la piedra
  piedra.x -= velocidad;

  // Si la piedra se va de la pantalla, reaparece más adelante
  if (piedra.x < -piedra.width) {
    piedra.x = 800 + Math.random() * 200;
  }

  // Colisión más justa (solo el centro de la piedra)
  const margenColision = 25; // margen de tolerancia
  const colisionX =
    niño.x + niño.width > piedra.x + margenColision &&
    niño.x < piedra.x + piedra.width - margenColision;
  const colisionY =
    niño.y + niño.height > piedra.y + margenColision &&
    niño.y < piedra.y + piedra.height - 5;

  if (colisionX && colisionY) {
    enJuego = false;
  }
}

// Dibujar mensaje de “Perdiste”
function mensajePerdiste() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.font = "40px Arial";
  ctx.fillText("¡Chocaste con la roca!", 220, 180);
  ctx.font = "20px Arial";
  ctx.fillText("Presiona ENTER para reiniciar", 250, 220);
}

// Reiniciar el juego
function reiniciarJuego() {
  niño = { x: 80, y: 300, width: 60, height: 60, dy: 0, jumping: false };
  piedra = { x: 400, y: 330, width: 70, height: 40 };
  enJuego = true;
}

// Bucle del juego
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarFondo();
  dibujarPiedra();
  dibujarNiño();
  actualizar();
  if (!enJuego) mensajePerdiste();
  requestAnimationFrame(loop);
}

// Iniciar el juego cuando carguen las imágenes
window.onload = () => {
  loop();
};
