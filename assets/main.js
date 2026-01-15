
const nombre = prompt("Ingrese su nombre:");
const apellido = prompt("Ingrese su apellido:");


const inicialnombre = nombre.charAt(0).toLowerCase();
const fragmentoApellido = apellido.slice(0,3).toLowerCase();

const numeroAleatorio = Math.floor(Math.random() * 90) + 10;

const nombreUsuario = inicialnombre + fragmentoApellido + numeroAleatorio;

console.log("Tu nombre de usuario es: " + nombreUsuario);