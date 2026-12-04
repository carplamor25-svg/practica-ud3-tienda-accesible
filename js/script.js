// Olivar de la Sierra · Práctica UD3 · Esqueleto

var totalCarrito = 0;

// Añade un producto al carrito y actualiza el contador
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  var carrito = document.getElementById('carrito');
  carrito.textContent = 'Carrito: ' + totalCarrito + (totalCarrito === 1 ? ' producto' : ' productos');
}

// Valida el formulario de contacto
function enviar(event) {
  event.preventDefault();

  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var campos = [
    { control: nombre, error: document.getElementById('error-nombre'), mensaje: 'Introduce tu nombre.' },
    { control: correo, error: document.getElementById('error-correo'), mensaje: 'Introduce un correo electrónico válido.' }
  ];
  var correcto = true;
  var primerError = null;
  var estado = document.getElementById('estado-formulario');

  for (var i = 0; i < campos.length; i++) {
    var campo = campos[i];
    var valor = campo.control.value.trim();
    var invalido = valor === '' || (campo.control.type === 'email' && !campo.control.validity.valid);

    if (invalido) {
      campo.control.setAttribute('aria-invalid', 'true');
      campo.error.textContent = campo.mensaje;
      primerError = primerError || campo.control;
      correcto = false;
    } else {
      campo.control.removeAttribute('aria-invalid');
      campo.error.textContent = '';
    }
  }

  if (!correcto) {
    estado.textContent = 'Revisa los campos indicados antes de continuar.';
    primerError.focus();
    return;
  }

  estado.textContent = 'Formulario validado. El envío del mensaje no está configurado en esta página.';
}

document.querySelector('.formulario').addEventListener('submit', enviar);

var botonPausa = document.querySelector('.banner__pausa');
botonPausa.addEventListener('click', function () {
  var pausado = botonPausa.getAttribute('aria-pressed') === 'true';
  document.querySelector('.banner').classList.toggle('banner--pausado', !pausado);
  botonPausa.setAttribute('aria-pressed', String(!pausado));
  botonPausa.textContent = pausado ? 'Pausar aviso' : 'Reanudar aviso';
});
