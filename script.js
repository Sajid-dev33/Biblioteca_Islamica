// ===============================================
// MAKTABA — SCRIPT PRINCIPAL (ID: mdeonaod)
// ===============================================

// 1. ABRIR Y CERRAR EL MODAL
function abrirModal() {
    const modal = document.getElementById('modalAporte');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function cerrarModal() {
    const modal = document.getElementById('modalAporte');
    if (modal) {
        modal.style.display = 'none';
        document.getElementById('statusMensaje').innerText = '';
    }
}

window.addEventListener('click', (e) => {
    const modal = document.getElementById('modalAporte');
    if (e.target === modal) {
        cerrarModal();
    }
});

// 2. ALTERNAR ENTRE URL Y SUBIR ARCHIVO
function cambiarTipoEnvio() {
    const tipo = document.getElementById('tipoEnvio').value;
    const campoUrl = document.getElementById('campoUrl');
    const campoArchivo = document.getElementById('campoArchivo');
    const inputUrl = document.getElementById('linkPdf');
    const inputArchivo = document.getElementById('filePdf');

    if (tipo === 'url') {
        campoUrl.style.display = 'block';
        campoArchivo.style.display = 'none';
        
        inputUrl.setAttribute('required', 'true');
        inputArchivo.removeAttribute('required');
        inputArchivo.value = ''; // Limpiar selección previa
    } else {
        campoUrl.style.display = 'none';
        campoArchivo.style.display = 'block';
        
        inputArchivo.setAttribute('required', 'true');
        inputUrl.removeAttribute('required');
        inputUrl.value = ''; // Limpiar texto previo
    }
}

// 3. PROCESAR ENVÍO CON FORMSPREE (Formdata para soportar archivos adjuntos)
async function enviarAporte(event) {
    event.preventDefault(); // Detiene la recarga de la página

    const status = document.getElementById('statusMensaje');
    const form = document.getElementById('pdfForm');
    const btnSubmit = document.getElementById('btnSubmit');

    // Crear paquete de datos con el formulario nativo (soporta archivos y texto)
    const formData = new FormData(form);

    status.style.color = '#f1d38a';
    status.innerText = '⏳ Enviando documento a la biblioteca...';
    btnSubmit.disabled = true;

    try {
        const response = await fetch('https://formspree.io/f/mdeonaod', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            status.style.color = '#4caf50';
            status.innerText = '✅ ¡Aporte enviado con éxito! Nos llegará directamente a tu correo.';
            form.reset();
            cambiarTipoEnvio(); // Resetea a la vista inicial de URL
            setTimeout(() => {
                cerrarModal();
                btnSubmit.disabled = false;
            }, 3000);
        } else {
            throw new Error('Error en la respuesta del servidor');
        }
    } catch (error) {
        status.style.color = '#ff6b6b';
        status.innerText = '❌ No se pudo enviar el archivo. Verifica tu conexión e inténtalo de nuevo.';
        btnSubmit.disabled = false;
    }
}