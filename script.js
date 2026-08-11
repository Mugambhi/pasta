document.addEventListener("DOMContentLoaded", () => {
    // Animação de entrada para os campos do formulário com GSAP
    gsap.to("form input, #entrar", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
    });
  
    const button = document.querySelector("#entrar");
  
    // Ação de clique com simulação de carregamento
    button.onclick = function (event) {
      event.preventDefault(); // Impede o envio do formulário
      button.textContent = "Carregando...";
      button.classList.add("loading");
  
      setTimeout(() => {
        button.textContent = "Entrar";
        button.classList.remove("loading");
      }, 3000); // 3 segundos de espera
    };
  
    // Animação de pulsação ao passar o mouse por cima
    button.onmouseover = () => {
      gsap.killTweensOf(button); // Para qualquer animação anterior no botão
      gsap.to(button, {
        scale: 1.05,
        duration: 0.3,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    };
  
    // Restaura o botão ao tamanho original ao tirar o mouse
    button.onmouseout = () => {
      gsap.killTweensOf(button); // Cancela a pulsação infinita imediatamente
      gsap.to(button, { 
        scale: 1, 
        duration: 0.2,
        ease: "power1.out"
      });
    };
  });
  