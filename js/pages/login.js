const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
const user = document.getElementById("usernameRegister");
const formRegister = document.getElementById("formRegister");
const email = document.getElementById("emailRegister");
const password = document.getElementById("passwordRegister");
const confirmPassword = document.getElementById("confirmPasswordRegister");
const cpf = document.getElementById("cpfRegister");
const idade = document.getElementById("idadeRegister");

idade.addEventListener("input", () => {
  const regexIdade = /^[a-zA-Z]+$/;
  idade.value = idade.value.replace(regexIdade, "");
});

cpf.addEventListener("input", () => {
  cpf.value = cpf.value.replace(/\D/g, "");
  cpf.value = cpf.value.substring(0, 11);
  cpf.value = cpf.value.replace(/(\d{3})(\d)/, "$1.$2");
  cpf.value = cpf.value.replace(/(\d{3})(\d)/, "$1.$2");
  cpf.value = cpf.value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
});

formRegister.addEventListener("submit", (e) => {
  e.preventDefault();
  checkUser();
  checkEmail();
  checkPassword();
  checkConfirmPass();
  checkIdade();
  checkCpf();
});


const checkConfirmPass = () => {
  if (
    confirmPassword.value != password.value ||
    confirmPassword.value.length < 1
  ) {
    const erroExistenteCheckPass = document.getElementById(
      "alertaErrConfirmSenha",
    );

    if (erroExistenteCheckPass) {
      erroExistenteCheckPass.remove();
    }

    const alertaErrConfirmSenha = document.createElement("span");
    alertaErrConfirmSenha.setAttribute("id", "alertaErrConfirmSenha");
    alertaErrConfirmSenha.innerHTML =
      "A senha e a confirmação devem ser iguais.";
    alertaErrConfirmSenha.style.borderTop = "2px solid red";
    alertaErrConfirmSenha.style.color = "red";
    confirmPassword.after(alertaErrConfirmSenha);
  }

  if (confirmPassword.value == password.value) {
    const erroExistenteCheckPass = document.getElementById(
      "alertaErrConfirmSenha",
    );
    if (erroExistenteCheckPass) {
      erroExistenteCheckPass.remove();
    }
  }
};

const checkPassword = () => {
  const regexPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/;

  if (!regexPassword.test(password.value)) {
    console.log(!regexPassword.test(password.value));
    const erroExistentePass = document.getElementById("alertaErrSenha");

    if (erroExistentePass) {
      erroExistentePass.remove();
    }

    const alertaErrSenha = document.createElement("span");
    alertaErrSenha.setAttribute("id", "alertaErrSenha");
    alertaErrSenha.innerHTML =
      "Senha deve ter caracteres especiais, números, letras maiúsculas e 10 dígitos";
    alertaErrSenha.style.borderTop = "2px solid red";
    alertaErrSenha.style.color = "red";
    password.after(alertaErrSenha);
  }

  if (regexPassword.test(password.value) || password.value.length >= 10) {
    const erroExistentePass = document.getElementById("alertaErrSenha");
    if (erroExistentePass) {
      erroExistentePass.remove();
    }
  }
};

const checkIdade = () => {
  if (idade.value < 18) {
    const erroExistenteIdade = document.getElementById("alertaErrIdade");

    if (erroExistenteIdade) {
      erroExistenteIdade.remove();
    }

    const alertaErrIdade = document.createElement("span");
    alertaErrIdade.setAttribute("id", "alertaErrIdade");
    alertaErrIdade.innerHTML = "O usuário deve ser maior de idade.";
    alertaErrIdade.style.borderTop = "2px solid red";
    alertaErrIdade.style.color = "red";
    idade.after(alertaErrIdade);
  }

  if (idade.value >= 18) {
    const erroExistenteIdade = document.getElementById("alertaErrIdade");
    if (erroExistenteIdade) {
      erroExistenteIdade.remove();
    }
  }
};

const checkCpf = () => {
  const regexCpf = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

  if (!regexCpf.test(cpf.value)) {
    const erroExistente = document.getElementById("alertaErrCpf");

    if (erroExistente) {
      erroExistente.remove();
    }

    const alertaErrCpf = document.createElement("span");
    alertaErrCpf.setAttribute("id", "alertaErrCpf");
    alertaErrCpf.innerHTML = "O CPF está incorreto";
    alertaErrCpf.style.borderTop = "2px solid red";
    alertaErrCpf.style.color = "red";
    cpf.after(alertaErrCpf);
  }
  if (regexCpf.test(cpf.value)) {
    const erroExistenteCpf = document.getElementById("alertaErrCpf");
    if (erroExistenteCpf) {
      erroExistenteCpf.remove();
    }
  }
 
};

const checkUser = () => {
    if (user.value.length < 3) {
      const erroExistenteUser = document.getElementById("alertaErrUser");

      if (erroExistenteUser) {
        erroExistenteUser.remove();
      }

      const alertaErrUser = document.createElement("span");
      alertaErrUser.setAttribute("id", "alertaErrUser");
      alertaErrUser.innerHTML = "Envie um nome de usuário válido";
      alertaErrUser.style.borderTop = "2px solid red";
      alertaErrUser.style.color = "red";
      user.after(alertaErrUser);
    }

    if (user.value.length >= 3) {
      const erroExistenteUser = document.getElementById("alertaErrUser");
      if (erroExistenteUser) {
        erroExistenteUser.remove();
      }
    }
  };

  const checkEmail = () => {
    if (email.value.length < 1) {
      const erroExistenteEmail = document.getElementById("alertaErrEmail");

      if (erroExistenteEmail) {
        erroExistenteEmail.remove();
      }

      const alertaErrEmail = document.createElement("span");
      alertaErrEmail.setAttribute("id", "alertaErrEmail");
      alertaErrEmail.innerHTML = "Envie um e-mail válido";
      alertaErrEmail.style.borderTop = "2px solid red";
      alertaErrEmail.style.color = "red";
      email.after(alertaErrEmail);
    }

    if (email.value.length >= 3) {
      const erroExistenteEmail = document.getElementById("alertaErrEmail");
      if (erroExistenteEmail) {
        erroExistenteEmail.remove();
      }
    }
  };

