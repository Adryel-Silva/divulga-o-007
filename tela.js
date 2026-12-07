
document.addEventListener("DOMContentLoaded", () => {

    // Seleciona os elementos do HTML
    const stamp = document.querySelector(".stamp");
    const items = document.querySelectorAll(".agent-info li");

    // Função para criar uma pausa
    const wait = (ms) =>
        new Promise(resolve => setTimeout(resolve, ms));

    // Função que digita o texto
   async function typeText(element, text) {
    
    element.style.visibility = "visible";

    for (let i = 0; i < text.length; i++) {

        element.textContent += text[i];

        await wait(45);
    }
}
    // Controla toda a sequência
    async function startDossier() {

        // Aguarda antes de mostrar o carimbo
        await wait(500);

        // Revela o carimbo
        stamp.classList.add("show");

        // Aguarda o impacto do carimbo
        await wait(900);

        // Percorre cada item da lista
        for (const item of items) {

            const text = item.textContent;

            // Limpa o texto original
            item.textContent = "";

            // Digita a informação
            await typeText(item, text);

            // Pausa antes da próxima linha
            await wait(300);
        }
    }
    const logo = document.querySelector(".logo-system");

logo.classList.add("active");

    // Inicia a animação
    startDossier();

});
