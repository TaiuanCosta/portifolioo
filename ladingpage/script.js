document.addEventListener('DOMContentLoaded', function() {

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    

    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeButton();
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton();
    });
    
    function updateThemeButton() {
        const currentTheme = body.getAttribute('data-theme');
        themeToggle.textContent = currentTheme === 'dark' ? '🌞 Tema Claro' : '🌙 Tema Escuro';
    }
    
    // Foto de perfil
    const profileImg = document.getElementById('perfil');
    profileImg.addEventListener('click', () => {
        alert('Olá! Bem-vindo ao meu portfólio!');
    });
    

    const projectsToggle = document.getElementById('projects-toggle');
    const projectsContent = document.getElementById('projects-content');
    
    projectsToggle.addEventListener('click', () => {
        projectsContent.classList.toggle('hidden');
        projectsToggle.textContent = projectsContent.classList.contains('hidden') 
            ? 'Mostrar Projetos' 
            : 'Ocultar Projetos';
    });
    
    // Efeito nas habilidades
    const skills = document.querySelectorAll('.skill');
    skills.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});