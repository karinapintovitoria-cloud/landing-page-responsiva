// Botão principal

const botao = document.getElementById("btnSaibaMais");

botao.addEventListener("click", function(){

    alert("Obrigado pelo interesse! Role a página para solicitar um orçamento.");

});


// Formulário

const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});


// API ViaCEP

const buscarCep = document.getElementById("buscarCep");

buscarCep.addEventListener("click", function(){

    const cep = document.getElementById("cep").value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)

    .then(response => response.json())

    .then(dados => {

        document.getElementById("cidade").value = dados.localidade;

    })

    .catch(() => {

        alert("CEP não encontrado.");

    });

});
