document.addEventListener('DOMContentLoaded', () => {
    let cartItems = 0;
    const cartCounter = document.getElementById('cart-count');
    const buttons = document.querySelectorAll('.btn-add');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Atualiza contador
            cartItems++;
            cartCounter.innerText = cartItems;

            // Feedback Visual no Botão
            const originalText = btn.innerText;
            btn.innerText = "ITEM ADICIONADO";
            btn.style.backgroundColor = "#d5001c";
            btn.style.color = "#fff";

            // Estilização temporária do contador
            cartCounter.style.color = "#d5001c";
            cartCounter.style.fontWeight = "bold";

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "#fff";
                btn.style.color = "#000";
                cartCounter.style.color = "#888";
            }, 1200);
        });
    });
});