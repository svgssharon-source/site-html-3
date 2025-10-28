// Seleciona o formulário e escuta o envio
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita o envio automático

    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;
    const cpf = document.querySelector("#cpf").value;

    // Verificação simples
    if (nome === "" || email === "" || cpf === "") {
      alert("Por favor, preencha todos os campos obrigatórios!");
      return;
    }

    // Verificação de formato básico do email
    if (!email.includes("@")) {
      alert("Por favor, insira um e-mail válido!");
      return;
    }

    // Se tudo estiver certo
    alert("Cadastro realizado com sucesso!");
    form.reset();
  });
}

