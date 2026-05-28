document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe y recargue la página

    // Obtiene los valores del formulario
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Obtiene el usuario almacenado en LocalStorage
    const user = JSON.parse(localStorage.getItem(email));

    // Verifica si el usuario existe y si la contraseña es correcta
    if (user && user.password === password) {
        // Si la autenticación es exitosa, guarda el estado de usuario logueado en LocalStorage
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUser', email);  // Guarda el email del usuario logueado
        window.location.href = "index.html"; // Redirige a la página principal
    } else {
        // Si la autenticación falla, muestra un mensaje de error
        document.getElementById('error-message').style.display = 'block';
    }
});
