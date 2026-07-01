document.addEventListener('DOMContentLoaded', () => {
    const quickForm = document.getElementById('quickContactForm');

    if (quickForm) {
        quickForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const submitBtn = quickForm.querySelector('.btn-submit');
            const originalMarkup = submitBtn.innerHTML;
            
            // Mock de carregamento de API externa
            submitBtn.innerHTML = 'Enviando... <i class="fa-solid fa-circle-notch fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Mensagem enviada com sucesso! A equipe Cycle Vision responderá em breve.');
                quickForm.reset();
                submitBtn.innerHTML = originalMarkup;
                submitBtn.disabled = false;
            }, 1200);
        });
    }
});