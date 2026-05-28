// Función para cambiar entre los juegos visibles
function cambiarJuego(direction, section) {
    const container = document.getElementById(section);
    const juegos = container.getElementsByClassName('juego');
    let currentIndex = -1;

    // Encontrar el índice del juego actualmente visible
    for (let i = 0; i < juegos.length; i++) {
        if (juegos[i].style.display !== 'none') {
            currentIndex = i;
            break;
        }
    }

    // Calcular el nuevo índice
    let newIndex = currentIndex + direction;

    // Asegurarse de que el índice esté dentro del rango
    if (newIndex >= juegos.length) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = juegos.length - 1;
    }

    // Mostrar el juego correspondiente y ocultar el actual
    for (let i = 0; i < juegos.length; i++) {
        juegos[i].style.display = 'none';
    }
    juegos[newIndex].style.display = 'block';
}