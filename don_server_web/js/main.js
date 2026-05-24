/**
 * js/main.js
 * Funcionalidad principal del Front-end
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Manejo del formulario de contacto (nosotros.html)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por contactar a DON SERVER! Hemos recibido tu mensaje y nos comunicaremos pronto.');
            contactForm.reset();
        });
    }

    // 2. Interacción del carrito (producto.html)
    const btnAddCart = document.getElementById('btn-add-cart');
    if (btnAddCart) {
        btnAddCart.addEventListener('click', () => {
            const currentText = btnAddCart.textContent;
            btnAddCart.textContent = 'Añadido ✓';
            btnAddCart.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                btnAddCart.textContent = currentText;
                btnAddCart.style.backgroundColor = '';
            }, 2000);
        });
    }
});
