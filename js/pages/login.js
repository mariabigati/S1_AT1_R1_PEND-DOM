const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

const formRegister = document.getElementById("formRegister");
const email = document.getElementById("emailRegister");
const password = document.getElementById("passwordRegister");
const confirmPassword = document.getElementById("confirmPasswordRegister");
const cpf = document.getElementById("cpfRegister");
const idade = document.getElementById("idadeRegister");

password.addEventListener("blur", () => {
      const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/

      if (!regexPassword.test(password.value)) {
       alert("A senha deve ter ao menos 1 caractere especial, 1 letra maiúscula, 1 número e no mínimo 10 dígitos.")
      }
    }
);


confirmPassword.addEventListener("blur", () => {
  if(confirmPassword.value != password.value) {
    alert("Por favor, confirme a senha novamente! Senha e confirmação não podem ser diferentes!");
  }
});

idade.addEventListener("input", () => {
  const regexIdade = /^[a-zA-Z]+$/
  idade.value = idade.value.replace(regexIdade, "");
})

cpf.addEventListener("input", ()=> {
    
    cpf.value = cpf.value.replace(/\D/g, "");
    cpf.value = cpf.value.substring(0, 11);
    cpf.value = cpf.value.replace(/(\d{3})(\d)/, "$1.$2");
    cpf.value = cpf.value.replace(/(\d{3})(\d)/, "$1.$2"); 
    cpf.value = cpf.value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
 
})

formRegister.addEventListener("submit", (e) => {
  e.preventDefault();
  checkIdade();
  checkCpf();
  alert("Existem campos vazios e/ou incorretos! Por favor, envie todos os dados para se registrar.")
})

const checkIdade = () => {
   if(idade.value <= 18) {

    const erroExistente = document.getElementById("alertaErrIdade");

    if (erroExistente) {
        erroExistente.remove();
    }

    const alertaErrIdade = document.createElement("span");
    alertaErrIdade.setAttribute("id", "alertaErrIdade")
    alertaErrIdade.innerHTML = "O usuário deve ser maior de idade."
    idade.after(alertaErrIdade);
  }
}

const checkCpf = () => {
  const regexCpf = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/
  if(!regexCpf.test(cpf.value)) {
     const erroExistente = document.getElementById("alertaErrCpf");

    if (erroExistente) {
        erroExistente.remove();
    }

    const alertaErrCpf = document.createElement("span");
    alertaErrCpf.setAttribute("id", "alertaErrCpf")
    alertaErrCpf.innerHTML = "O CPF está incorreto"
    cpf.after(alertaErrCpf);
  }
  }



