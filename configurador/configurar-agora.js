function updateCar(color, element) {
    const carImg = document.getElementById('porsche-render');
    
    // 1. Efeito visual de saída
    carImg.style.opacity = "0";

    setTimeout(() => {
        // 2. TENTATIVA DE CAMINHO SIMPLIFICADO
        // O ../ sai da pasta 'configurador' e entra em 'assets/images/'
        carImg.src = `../assets/images/images/porsche-${color}.png`;
        
        // 3. Efeito visual de entrada
        carImg.style.opacity = "1";
    }, 300);

    // Atualiza a bolinha selecionada
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
}