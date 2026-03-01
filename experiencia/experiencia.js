document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('start-engine');
    const bgMedia = document.querySelector('.bg-media');

    btn.addEventListener('click', () => {
        // Feedback Visual
        btn.innerText = "Sintonizando...";
        btn.style.borderColor = "#d5001c";
        btn.style.color = "#d5001c";

        // Simulação de "ignição"
        setTimeout(() => {
            document.body.style.backgroundColor = "#111";
            bgMedia.style.opacity = "0.8";
            bgMedia.style.transform = "scale(1.05)";
            bgMedia.style.transition = "all 2s ease";
            
            btn.innerText = "Motor Ligado";
            console.log("Ignição Porsche ativada.");
            
            // Aqui você poderia adicionar um audio.play() se tiver o arquivo
            const engineSound = document.getElementById('engine-sound');
            if (engineSound) {
                engineSound.play();
            }
        }, 1000);
    });
});








document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('start-engine');
    const audio = document.getElementById('engine-sound');
    
    let isEngineOn = false; 

    // Função para resetar o botão para o estado original (Branco/Desligado)
    function resetBotao() {
        isEngineOn = false;
        btn.textContent = "LIGAR O MOTOR";
        btn.style.color = "#ffffff";
        btn.style.borderColor = "#ffffff";
        audio.pause();
        audio.currentTime = 0; // Reinicia o áudio
    }

    btn.addEventListener('click', function() {
        if (!isEngineOn) {
            // LIGAR
            isEngineOn = true;
            this.textContent = "MOTOR LIGADO"; // Texto conforme sua imagem
            this.style.color = "#d5001c";      // Vermelho Porsche
            this.style.borderColor = "#d5001c";
            audio.play();
        } else {
            // DESLIGAR MANUALMENTE (Se clicar de novo)
            resetBotao();
        }
    });

    // EVENTO MÁGICO: Detecta quando o som acaba sozinho
    audio.addEventListener('ended', () => {
        resetBotao();
    });
});