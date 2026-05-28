document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-reseñas");
    const nombre = document.getElementById("nombre");
    const valoracion = document.getElementById("valoracion");
    const comentario = document.getElementById("comentario");
    const contador = document.getElementById("contador");
    const listaComentarios = document.getElementById("reseñas");

    // Obtener el nombre del juego desde el título de la página
    const juegoActual = document.getElementById("titulo-juego").textContent.trim();

    // Cargar reseñas desde localStorage solo para este juego
    let reseñas = JSON.parse(localStorage.getItem(`reseñas-${juegoActual}`)) || [];

    function actualizarInterfaz() {
        listaComentarios.innerHTML = "";
        let totalReseñas = reseñas.length;
        let sumatoriaPuntajes = 0;

        let distribucion = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

        reseñas.forEach(reseña => {
            sumatoriaPuntajes += reseña.puntuacion;
            distribucion[reseña.puntuacion]++;
            listaComentarios.innerHTML += `<p><strong>${reseña.usuario}:</strong> ${"⭐".repeat(reseña.puntuacion)} ${reseña.texto ? `"${reseña.texto}"` : ""}</p>`;
        });

        document.getElementById("total-resenas").textContent = totalReseñas;
        document.getElementById("promedio").textContent = totalReseñas > 0 ? (sumatoriaPuntajes / totalReseñas).toFixed(1) : "0.0";

        for (let i = 1; i <= 5; i++) {
            document.getElementById(`estrella-${i}`).textContent = distribucion[i] || 0;
        }
    }

    comentario.addEventListener("input", () => {
        contador.textContent = `${comentario.value.length} / 500 caracteres`;
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let usuario = nombre.value.trim() || "Anónimo";
        let puntuacion = parseInt(valoracion.value);
        let textoComentario = comentario.value.trim();

        let nuevaReseña = { usuario, puntuacion, texto: textoComentario };
        reseñas.push(nuevaReseña);

        // Guardar solo las reseñas del juego actual en localStorage
        localStorage.setItem(`reseñas-${juegoActual}`, JSON.stringify(reseñas));

        form.reset();
        contador.textContent = "0 / 500 caracteres";
        actualizarInterfaz();
    });

    actualizarInterfaz();
});
