// =========================================
// MENSAGENS DE RETORNO
// =========================================

function exibirMensagem(mensagem, tipo) {

    var cardMensagem = document.getElementById("cardErro");
    var textoMensagem = document.getElementById("mensagem_erro");

    cardMensagem.classList.remove("erro", "sucesso");
    cardMensagem.classList.add(tipo);

    textoMensagem.textContent = mensagem;

    cardMensagem.hidden = false;
}

function ocultarMensagem() {

    var cardMensagem = document.getElementById("cardErro");

    cardMensagem.hidden = true;
}

// =========================================
// CADASTRO DE ADMINISTRADORES
// =========================================

function cadastrar() {

    ocultarMensagem();

    // Recuperando os valores dos inputs
    var nomeVar = document.getElementById("nome_input").value.trim();
    var emailVar = document.getElementById("email_input").value.trim();
    var senhaVar = document.getElementById("senha_input").value;
    var confirmacaoSenhaVar = document.getElementById("confirmacao_senha_input").value;

    // Verificando campos vazios
    if (
        nomeVar == "" ||
        emailVar == "" ||
        senhaVar.trim() == "" ||
        confirmacaoSenhaVar.trim() == ""
    ) {
        exibirMensagem("Preencha todos os campos.", "erro");
        return false;
    }

    // Validando o e-mail
    if (!document.getElementById("email_input").checkValidity()) {
        exibirMensagem("Informe um e-mail válido.", "erro");
        return false;
    }

    // Validando o tamanho da senha
    if (senhaVar.length < 8) {
        exibirMensagem("A senha deve possuir pelo menos 8 caracteres.", "erro");
        return false;
    }

    // Verificando a confirmação da senha
    if (senhaVar != confirmacaoSenhaVar) {
        exibirMensagem("As senhas informadas não coincidem.", "erro");
        return false;
    }

    // Validação concluída
    // Recupera o token do administrador autenticado
    var token = sessionStorage.TOKEN_USUARIO;

    if (!token) {
        redirecionarLogin();
        return;
    }

    // Desabilita o botão durante o cadastro
    var botaoCadastro = document.querySelector(".botao-cadastro");

    botaoCadastro.disabled = true;

    // Envia os dados para a API
    fetch("/usuarios/cadastrar", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },

        body: JSON.stringify({
            nomeServer: nomeVar,
            emailServer: emailVar,
            senhaServer: senhaVar
        })

    }).then(function (resposta) {

        if (resposta.status == 401) {
            limparSessao();
            return;
        }

        return resposta.json().then(function (json) {

            if (resposta.ok) {

                exibirMensagem(
                    "Administrador cadastrado com sucesso!",
                    "sucesso"
                );

                // Limpa os campos do formulário
                document.getElementById("nome_input").value = "";
                document.getElementById("email_input").value = "";
                document.getElementById("senha_input").value = "";
                document.getElementById("confirmacao_senha_input").value = "";

            } else {

                exibirMensagem(json.mensagem, "erro");

            }

        });

    }).catch(function (erro) {

        console.error(erro);

        exibirMensagem(
            "Não foi possível realizar o cadastro.",
            "erro"
        );

    }).finally(function () {

        botaoCadastro.disabled = false;

    });

}