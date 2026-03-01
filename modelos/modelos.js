document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todas as linhas de modelos para aplicar o efeito
    const rows = document.querySelectorAll('.model-row');

    // Configuração para detectar quando o elemento aparece na tela
    const observerOptions = {
        threshold: 0.15, // Ativa quando 15% do modelo estiver visível
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe que faz o elemento subir e aparecer
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Executa apenas uma vez
            }
        });
    }, observerOptions);

    // Aplica o estado inicial (escondido) e começa a observar
    rows.forEach(row => {
        row.style.opacity = "0";
        row.style.transform = "translateY(50px)";
        row.style.transition = "all 0.8s ease-out";
        revealOnScroll.observe(row);
    });
});







document.addEventListener('DOMContentLoaded', () => {
    const rows = document.querySelectorAll('.model-row');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    rows.forEach(row => {
        // Estado inicial via JS para garantir que comece invisível
        row.style.opacity = "0";
        row.style.transform = "translateY(50px)";
        row.style.transition = "all 1s ease-out";
        observer.observe(row);
    });
});

// Adicione este estilo dinamicamente para o efeito de scroll funcionar
const style = document.createElement('style');
style.innerHTML = `.model-row.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);


// Seleciona o botão de configurar do GT3 RS
const btnConfig = document.querySelector('.btn-primary');

if (btnConfig) {
    btnConfig.addEventListener('click', (e) => {
        e.preventDefault(); // Previne a mudança imediata
        const targetUrl = btnConfig.getAttribute('href');

        // Efeito de saída: escurece a página
        document.body.style.transition = "opacity 0.5s ease";
        document.body.style.opacity = "0";

        // Redireciona após a animação
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 500);
    });
}






const modal = document.getElementById("modal-info");
const modalBody = document.getElementById("modal-body");
const closeModal = document.querySelector(".close-modal");

// Dados dos modelos
const specs = {
    "GT3 RS": {
        potencia: "525 cv",
        zeroA100: "3,2 s",
        velocidade: "296 km/h",
        motor: "6 cilindros boxer de 4,0 litros"
    },
    "Turbo S": {
        potencia: "761 cv",
        zeroA100: "2,8 s",
        velocidade: "260 km/h",
        motor: "Elétrico (Bateria Performance Plus)"
    }
};

// Captura cliques em todos os botões "Saiba mais"
document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        // Pega o nome do modelo do título <h2> próximo ao botão
        const modeloNome = button.closest('.model-info').querySelector('h2').innerText;
        const data = specs[modeloNome];

        if (data) {
            modalBody.innerHTML = `
                <h2 style="font-size: 2.5rem; margin-bottom: 10px;">${modeloNome}</h2>
                <p style="color: #888; margin-bottom: 30px;">Especificações Técnicas</p>
                <div class="modal-grid">
                    <div class="spec-item"><span class="spec-label">Potência</span><span class="spec-value">${data.potencia}</span></div>
                    <div class="spec-item"><span class="spec-label">0–100 km/h</span><span class="spec-value">${data.zeroA100}</span></div>
                    <div class="spec-item"><span class="spec-label">V. Máxima</span><span class="spec-value">${data.velocidade}</span></div>
                    <div class="spec-item"><span class="spec-label">Motor</span><span class="spec-value">${data.motor}</span></div>
                </div>
            `;
            modal.style.display = "block";
        }
    });
});

// Fechar modal
closeModal.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };