document.addEventListener('DOMContentLoaded', () => {
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            console.log('Carrossel Banner: Voltar Slide');
            // Estrutura expansível para múltiplos banners futuros
        });

        nextBtn.addEventListener('click', () => {
            console.log('Carrossel Banner: Avançar Slide');
            // Estrutura expansível para múltiplos banners futuros
        });
    }
});