// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos los elementos que vamos a usar
    const cards = document.querySelectorAll('.poem-card');
    const modal = document.getElementById('poem-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const closeBtn = document.querySelector('.close-btn');

    // Función para abrir la ventana con el poema
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Sacamos el título y el texto del poema del HTML
            const title = card.getAttribute('data-title');
            const poem = card.getAttribute('data-poem');

            // Los ponemos en la ventana emergente
            modalTitle.textContent = title;
            modalText.innerHTML = poem; 

            // Mostramos la ventana
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Evita que el fondo haga scroll
        });
    });

    // Función para cerrar cuando hacen clic en la "X"
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Devuelve el scroll al fondo
    });

    // Función para cerrar si hacen clic fuera del cuadro del poema
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
});