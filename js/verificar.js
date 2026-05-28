// Verifica si el usuario está logueado al cargar la página
window.onload = function() {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn !== 'true') {
        alert('Debes iniciar sesión para comprar.');
        window.location.href = 'index.html';  // Redirige a la página de inicio de sesión
    }
}

// Función para realizar una compra (ejemplo simple)
function comprar(product) {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn === 'true') {
        alert(`Has comprado ${product}!`);
    } else {
        alert('Debes iniciar sesión para realizar una compra.');
    }
}

// Función para cerrar sesión
function logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    alert('Has cerrado sesión.');
    window.location.href = 'index.html'; // Redirige a la página de inicio de sesión
}
