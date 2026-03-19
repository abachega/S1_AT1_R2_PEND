const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

const nome = document.getElementById("nome")
const email = document.getElementById("email")
const idade = document.getElementById("idade")
const senha = document.getElementById("senha")
const confirmarSenha = document.getElementById("confirmar_senha")
const cpf = document.getElementById("cpf")
const form = document.getElementById("formulario")
const msgError = document.getElementsByClassName("msgError")[0]

// ---------->NOME
nome.addEventListener("input", (event)=>{
    console.log( event.target.value)
    const regex = /^[a-zA-ZÀ-ÿ\s]+$/;

    console.log(regex.test(event.target.value))

    if(event.target.value.length < 3){
        console.log("O nome precisa ser maior que 3 caracteres!")
    }

    if(!regex.test(event.target.value)){
        console.log("Nome invalido!")
    }
})

// ---------->EMAIL
email.addEventListener("input", (event)=>{
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  console.log(regexEmail.test(event.target.value))

  if(!regexEmail.test(event.target.value)){
    console.log("E-mail invalido")
}

})
// ---------->IDADE
idade.addEventListener("input", (event)=>{
    let idade = event.target.value.replace(/\D/g, "")
    console.log(idade)

    if(idade >= 18){
      console.log("Você é maior de idade")
    }else{
      console.log("Você é de menor, não pode fazer cadastro")
    }
})

// ---------->CPF
cpf.addEventListener("input", (event)=>{
    let valorCPF = event.target.value

    valorCPF =valorCPF.replace(/\D/g, "")
    valorCPF = valorCPF.substring(0, 11)

    valorCPF = valorCPF.replace(/(\d{3})(\d)/,"$1.$2");
    valorCPF = valorCPF.replace(/(\d{3})(\d)/,"$1.$2");
    valorCPF = valorCPF.replace(/(\d{3})(\d{1,2})$/,"$1-$2");
    event.target.value = valorCPF
})

// ----------->SENHA
senha.addEventListener("input", (event) => {
  let senha = event.target.value;

  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/;

  if (regex.test(senha)) {
    console.log("Senha válida");
  } else {
    console.log("Senha inválida. Precisa ter:");
    console.log("mínimo de 10 caracteres");
    console.log("1 letra maiúscula");
    console.log("1 número");
    console.log("1 caractere especial");
  }
});

// ----------->CONFIRMAR SENHA
confirmarSenha.addEventListener("input", (event)=>{
  let confirmar = event.target.value

  if(confirmar === senha.value){
    console.log("Senhas iguais")
  }else{
    console.log("Senhas diferentes")
  }
})

// -----------------------
const createDisplayMsgError = (mensagem)=>{
  msgError.style.color = "red"
    msgError.textContent = mensagem

    setTimeout(()=>{
        msgError.textContent = ""
    }, 5000)
}

const checkNome = () =>{
     const nomeRegex = /^[a-zA-ZÀ-ÿ\s]+$/;

     return nomeRegex.test(nome.value) && nome.value.length > 3
}

form.addEventListener("submit", (event)=>{
    event.preventDefault()

    if(!checkNome()){
        createDisplayMsgError("nome invalido")
        return
    }
})

form.addEventListener("submit", (event) => {
  let valorIdade = idade.value.replace(/\D/g, "");

  if (valorIdade < 18) {
    event.preventDefault();
    console.log("Você é menor de idade, não pode fazer cadastro");
  } 
  
});

form.addEventListener("submit", (event)=>{
  event.preventDefault()
  const nomeRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
  if(!nomeRegex.test(nome.value) || nome.value.length < 3){
     createDisplayMsgError("Nome inválido");
     return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!regexEmail.test(email.value)){
     createDisplayMsgError("Email inválido");
     return;
  }

  let valorIdade = idade.value.replace(/\D/g, "");
  if(valorIdade < 18){
    createDisplayMsgError("Você é menor de idade");
     return;
  }

  let cpfLimpo = cpf.value.replace(/\D/g, "");
  if(cpfLimpo.length !== 11){
    createDisplayMsgError("Cpf inválido");
     return;
  }

  const regexSenha = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/;
  if(!regexSenha.test(senha.value)){
    createDisplayMsgError("Senha inválido");
     return;
  }

  if(senha.value !== confirmarSenha.value){
    createDisplayMsgError("Senhas diferentes");
     return;
  }

   msgError.textContent = "";
   console.log("Cadastro enviado com sucesso!");

   form.submit();
  
})



