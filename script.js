const btn = document.getElementById("btn");
const mensaje = document.getElementById("mensaje");

let revelado = false;

btn.addEventListener("click", () => {
  if (!revelado) {
    mensaje.innerHTML = `
      Te elegiría incluso en la noche más eterna.<br>
      Donde no hay luz, sos mi refugio.<br>
      Donde todo tiembla… vos sos mi calma.<br><br>
      🖤
    `;
    btn.textContent = "Sé mi mujer para siempre.";
    revelado = true;
  }
});
