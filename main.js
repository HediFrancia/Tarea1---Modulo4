const formulario = document.getElementById('formContacto');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const mensaje = document.getElementById('mensaje').value;

  resultado.style.display = 'block';
  resultado.classList.add('resultado--exitoso');

  resultado.innerHTML = `
    Mensaje enviado correctamente.<br><br>
    Nombre  : ${nombre}<br>
    Correo  : ${correo}<br>
    Mensaje : ${mensaje}
  `;

  formulario.reset();
});