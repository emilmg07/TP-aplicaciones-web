// Completar con el número comercial real (código de país y área, sin +).
export const TELEFONO_COMERCIAL = '5493513205268';
export function enlaceWhatsApp(mensaje, telefono = TELEFONO_COMERCIAL) {
    if (telefono && !/^\d{8,15}$/.test(telefono)) throw new Error('Número inválido');
    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
}
export function agregarEnvio(destino, mensaje) {
    const enlace = document.createElement('a');
    enlace.className = 'button button--primary';
    enlace.href = enlaceWhatsApp(mensaje);
    enlace.target = '_blank'; enlace.rel = 'noopener noreferrer';
    enlace.textContent = 'Continuar en WhatsApp';
    const estado = document.createElement('p');
    estado.setAttribute('role','status');
    estado.textContent = TELEFONO_COMERCIAL ? 'Confirmá el envío en WhatsApp.' : 'Seleccioná el contacto de Amber Club en WhatsApp. El número comercial aún no está configurado.';
    enlace.addEventListener('click', () => { estado.textContent = 'WhatsApp abierto: confirmá el destinatario y presioná Enviar. El sitio no verifica la entrega.'; });
    destino.append(enlace, estado);
}
