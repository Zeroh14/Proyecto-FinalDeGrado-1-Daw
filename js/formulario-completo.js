// Función para formatear el número de tarjeta
function formatCardNumber(event) {
    const input = event.target;
    let value = input.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})(\d{1,4})/, '$1 $2');
    input.value = value;
}

// Función para formatear la fecha de expiración (MM/AA)
function formatExpirationDate(event) {
    const input = event.target;
    let value = input.value.replace(/\D/g, '');
    if (value.length > 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    input.value = value;
}

// Validación del formulario antes de enviarlo
document.getElementById('purchase-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevenir envío del formulario por defecto

    // Obtener los valores de los campos
    const cardNumber = document.getElementById('card-number').value;
    const cardholderName = document.getElementById('cardholder-name').value;
    const expirationDate = document.getElementById('expiration-date').value;
    const cvv = document.getElementById('cvv').value;

    // Validar que los campos no estén vacíos
    if (!cardNumber || !cardholderName || !expirationDate || !cvv) {
        document.getElementById('error-message').style.display = 'block';
        return;
    }

    // Validar formato de la tarjeta (debe tener 16 dígitos)
    const cardNumberRegex = /^\d{4} \d{4} \d{4} \d{4}$/;
    if (!cardNumberRegex.test(cardNumber)) {
        document.getElementById('error-message').style.display = 'block';
        return;
    }

    // Validar formato de la fecha de expiración (MM/AA)
    const expirationDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expirationDateRegex.test(expirationDate)) {
        document.getElementById('error-message').style.display = 'block';
        return;
    }

    // Validar el código de seguridad (CVV)
    if (cvv.length !== 3 || isNaN(cvv)) {
        document.getElementById('error-message').style.display = 'block';
        return;
    }

    // Si todo es válido, puedes proceder con el envío del formulario (aquí solo mostramos un mensaje de éxito)
    alert("Pago exitoso. Gracias por tu compra.");
});
