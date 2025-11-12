document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Seleccionar TODOS los botones de "Me gusta"
    const likeButtons = document.querySelectorAll('.like-button');

    // 2. Definir la función que maneja el clic
    const toggleLike = (event) => {
        // event.currentTarget se refiere al botón específico que fue clickeado
        const button = event.currentTarget;
        
        // Alternar la clase 'liked' en ese botón
        button.classList.toggle('liked');

        // [Opcional] Se podría también actualizar el contador, 
        // pero para este clon simple, solo cambiamos el color.
    };

    // 3. Añadir el EventListener a CADA botón
    likeButtons.forEach(button => {
        button.addEventListener('click', toggleLike);
    });

});
