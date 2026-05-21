// ===============================
// AÇÕES GERAIS DO PROJETO
// ===============================

// Botões de reagendar
const botoesReagendar = document.querySelectorAll(".btn-reagendar");

botoesReagendar.forEach(function (botao) {
    botao.addEventListener("click", function (event) {
        event.preventDefault();

        alert("Você será direcionado para a tela de reagendamento.");
    });
});


// Botões de cancelar consulta
const botoesCancelar = document.querySelectorAll(".btn-cancelar");

botoesCancelar.forEach(function (botao) {
    botao.addEventListener("click", function (event) {
        event.preventDefault();

        alert("Consulta cancelada com sucesso.");
    });
});



// ===============================
// PÁGINA AGENDA
// ===============================

// Botão de nova solicitação
const botaoNovaSolicitacao = document.querySelector(".btn-nova-solicitacao");

if (botaoNovaSolicitacao) {
    botaoNovaSolicitacao.addEventListener("click", function () {
        alert("Você será direcionado para solicitar uma nova consulta.");
    });
}


// Botão confirmar consulta pendente
const botaoConfirmarConsulta = document.querySelector(".btn-confirmar-consulta");

if (botaoConfirmarConsulta) {
    botaoConfirmarConsulta.addEventListener("click", function () {

        const linhaConsulta = botaoConfirmarConsulta.closest("tr");
        const statusConsulta = linhaConsulta.querySelector(".status-consulta");

        statusConsulta.textContent = "Confirmado";

        statusConsulta.classList.remove("text-bg-warning");
        statusConsulta.classList.add("text-bg-success");

        botaoConfirmarConsulta.textContent = "Confirmado";

        botaoConfirmarConsulta.classList.remove("btn-outline-primary");
        botaoConfirmarConsulta.classList.add("btn-outline-success");

        alert("Consulta confirmada com sucesso!");
    });
}