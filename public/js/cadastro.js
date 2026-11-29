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
    exibirMensagem("Dados validados com sucesso! Cadastro ainda não integrado ao banco de dados.", "sucesso");

}