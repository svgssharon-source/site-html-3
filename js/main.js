// Simples exemplo de SPA e interatividade
document.addEventListener("DOMContentLoaded", () => {
  console.log("Site carregado com sucesso!");

  // Exemplo de mudança de tema
  const botaoTema = document.createElement("button");
  botaoTema.textContent = "🌙 Modo Escuro";
  botaoTema.classList.add("botao-tema");
  document.body.appendChild(botaoTema);

  let escuro = false;
  botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("escuro");
    escuro = !escuro;
    botaoTema.textContent = escuro ? "☀️ Modo Claro" : "🌙 Modo Escuro";
  });
});
