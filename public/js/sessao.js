// ==========================================
// VALIDAÇÃO DA SESSÃO
// ==========================================

function validarSessao() {

    var token = sessionStorage.TOKEN_USUARIO;

    if (!token) {
        limparSessao();
        return;
    }

    return fetch("/usuarios/sessao", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }

    }).then(function (resposta) {

        if (!resposta.ok) {
            throw new Error("Sessão inválida ou expirada.");
        }

        return resposta.json();

    }).then(function (usuario) {

        sessionStorage.ID_USUARIO = usuario.id;
        sessionStorage.NOME_USUARIO = usuario.nome;
        sessionStorage.EMAIL_USUARIO = usuario.email;

        var b_usuario = document.getElementById("b_usuario");

        if (b_usuario) {
            b_usuario.textContent = usuario.nome;
        }

        return true;

    }).catch(function () {

        limparSessao();
        return false;

    });
}


// ==========================================
// ENCERRAMENTO DA SESSÃO
// ==========================================

function limparSessao() {

    var token = sessionStorage.TOKEN_USUARIO;

    if (token) {

        fetch("/usuarios/sair", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token
            }
        }).then(function () {

            redirecionarLogin();

        }).catch(function () {

            redirecionarLogin();

        });

    } else {

        redirecionarLogin();

    }
}


function redirecionarLogin() {

    sessionStorage.clear();
    window.location = "/login.html";

}


// ==========================================
// INDICADOR DE CARREGAMENTO
// ==========================================

function aguardar() {

    var divAguardar = document.getElementById("div_aguardar");

    if (divAguardar) {
        divAguardar.style.display = "flex";
    }

}


function finalizarAguardar(texto) {

    var divAguardar = document.getElementById("div_aguardar");

    if (divAguardar) {
        divAguardar.style.display = "none";
    }

    var divErrosLogin = document.getElementById("div_erros_login");

    if (texto && divErrosLogin) {
        divErrosLogin.style.display = "flex";
        divErrosLogin.textContent = texto;
    }

}