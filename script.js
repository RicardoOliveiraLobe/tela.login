const signUpButton = document.getElementById("signUp");
const signInButton = document.getElementById("signIn");
const container = document.getElementById("container");

// Animação de deslizar
signUpButton.addEventListener("click", () =>
  container.classList.add("right-panel-active")
);
signInButton.addEventListener("click", () =>
  container.classList.remove("right-panel-active")
);

// --- LÓGICA DE MOSTRAR/ESCONDER SENHA ---
function setupPasswordToggle(toggleId, inputId) {
  const toggleElement = document.getElementById(toggleId);
  const inputElement = document.getElementById(inputId);

  toggleElement.addEventListener("click", function () {
    // Verifica o tipo atual
    const type =
      inputElement.getAttribute("type") === "password" ? "text" : "password";
    inputElement.setAttribute("type", type);

    // Alterna o ícone (olho aberto / fechado)
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  });
}

// Ativar para o Login e para o Cadastro
setupPasswordToggle("toggleLogin", "loginPassword");
setupPasswordToggle("toggleReg", "regPassword");

// --- LÓGICA DE VALIDAÇÃO ---
function validateInput(input, isEmail = false, isPassword = false) {
  const value = input.value.trim();
  let isValid = true;

  // Remove erro antigo
  input.classList.remove("error");

  // Checa se está vazio
  if (value === "") {
    isValid = false;
  }
  // Validação básica de Email
  else if (isEmail && (!value.includes("@") || !value.includes("."))) {
    isValid = false;
    alert("Por favor, insira um email válido.");
  }
  // Validação de tamanho de Senha
  else if (isPassword && value.length < 6) {
    isValid = false;
    alert("A senha deve ter pelo menos 6 caracteres.");
  }

  if (!isValid) {
    input.classList.add("error"); // Adiciona borda vermelha
  }

  return isValid;
}

// Evento de Submit do Cadastro
document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault(); // Impede o envio real do formulário para testarmos

    const nameValid = validateInput(document.getElementById("regName"));
    const emailValid = validateInput(document.getElementById("regEmail"), true);
    const passValid = validateInput(
      document.getElementById("regPassword"),
      false,
      true
    );

    if (nameValid && emailValid && passValid) {
      alert("Cadastro realizado com sucesso! (Simulação)");
      // Aqui código para enviar ao backend
    }
  });

// Evento de Submit do Login
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Impede o envio real

  const emailValid = validateInput(document.getElementById("loginEmail"), true);
  const passValid = validateInput(document.getElementById("loginPassword")); // Só checa se não está vazia no login

  if (emailValid && passValid) {
    alert("Login realizado com sucesso! (Simulação)");
  }
});
