document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('productsGrid');
    const prevBtn = document.getElementById('prodPrev');
    const nextBtn = document.getElementById('prodNext');
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');

    // Navegação horizontal do carrossel por cliques
    if (grid && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            grid.scrollBy({ left: -320, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            grid.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }

    // Toggle do coração de favoritos
    wishlistButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            icon.classList.toggle('fa-regular');
            icon.classList.toggle('fa-solid');
        });
    });
});