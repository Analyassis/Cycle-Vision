document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (darkModeToggle) {
        const toggleIcon = darkModeToggle.querySelector('i');
        let savedTheme = 'light';

        // Tenta capturar tema anterior com segurança
        try {
            savedTheme = localStorage.getItem('theme') || 'light';
        } catch (error) {
            console.warn("Aviso: Storage inacessível em ambiente local puro.");
        }

        // Aplica o tema inicial guardado
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            if (toggleIcon) toggleIcon.className = 'fa-solid fa-sun';
        }

        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const currentModeIsDark = document.body.classList.contains('dark-mode');

            // Salva se permitido
            try {
                localStorage.setItem('theme', currentModeIsDark ? 'dark' : 'light');
            } catch (error) {}

            // Altera graficamente o ícone da lua/sol
            if (toggleIcon) {
                toggleIcon.className = currentModeIsDark ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
            }
        });
    }
});