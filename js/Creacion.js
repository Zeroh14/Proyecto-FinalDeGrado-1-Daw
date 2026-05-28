document.getElementById('register-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe y recargue la página

    // Obtiene los valores del formulario
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Verifica si las contraseñas coinciden
    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    // Verifica si el correo ya está registrado
    if (localStorage.getItem(email)) {
        alert("Este correo ya está registrado.");
        return;
    }

    // Crea un objeto de usuario
    const user = {
        email: email,
        password: password
    };

    // Guarda el objeto usuario en LocalStorage
    localStorage.setItem(email, JSON.stringify(user));

    // Redirige a la página de inicio de sesión después de crear la cuenta
    alert("Cuenta creada exitosamente.");
    window.location.href = "InicioSesion.html";
});
