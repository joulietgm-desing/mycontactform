console.log("JavaScript se está ejecutando correctamente");
// URL DE NUESTRA APLICACIÓN WEB DE GOOGLE APPS SCRIPT
const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbwEH_N16tpvVgw0QdT1NQZN_ZI6LFSvMh_-X6uNMNXreE3nR-dPck2HeHEvjvjyDRnG/exec";




// FUNCIÓN PARA ENVIAR EL FORMULARIO
function enviarFormulario(event) {


    // Evitar que la página se recargue
    event.preventDefault();
console.log("Se detectó el envío del formulario");

    // Obtener los valores de los campos
    let nombre = document.getElementById("nombre").value.trim();


    let correo = document.getElementById("correo").value.trim();


    let asunto = document.getElementById("asunto").value.trim();


    let mensaje = document.getElementById("mensaje").value.trim();




    // Obtener el espacio de respuesta
    let respuesta = document.getElementById("respuesta");




    // Verificar que los campos tengan información
    if (
        nombre === "" ||
        correo === "" ||
        asunto === "" ||
        mensaje === ""
    ) {


        respuesta.textContent = "Por favor, completa todos los campos.";


    } else {


        // Preparar los datos para enviarlos
        let datos = new URLSearchParams();


        datos.append("nombre", nombre);
        datos.append("correo", correo);
        datos.append("asunto", asunto);
        datos.append("mensaje", mensaje);




        // Enviar los datos a Google Apps Script
        fetch(URL_SCRIPT, {


            method: "POST",
            mode: "no-cors",
            body: datos


        })


        .then(() => {


            // Mostrar mensaje al usuario
            respuesta.textContent =
                "¡Gracias, " + nombre +
                "! Tu solicitud fue enviada. Revisa Google Sheets para verificar el registro.";


            // Limpiar el formulario
            document.getElementById("formulario-contacto").reset();


        })


        .catch(() => {


            // Mostrar mensaje si ocurre un error de conexión
            respuesta.textContent =
                "No fue posible enviar la solicitud. Inténtalo nuevamente.";


        });


    }


}




// CONECTAR LA FUNCIÓN CON EL FORMULARIO
document.getElementById("formulario-contacto")
    .addEventListener("submit", enviarFormulario);


