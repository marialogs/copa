window.alert("Bem vindo!");

function mudar_cor() {
    document.getElementById("titulo_form").style.color = "red";
}

function mudar_cor2() {
    document.getElementById("titulo_form").style.color = "black";
}

const curiosidade = document.getElementById("curiosidade");

console.log(curiosidade);

curiosidade.addEventListener("dblclick", function () {
    alert("Funcionou!");
    curiosidade.textContent = "A Alemanha venceu a Copa do Mundo quatro vezes: 1954, 1974, 1990 e 2014.";
});