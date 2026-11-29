/* ==================================================
   00. DADOS SIMULADOS
   ================================================== */

var jogadores = [];

var campeonatos = [];

var slotsCampeonato = [];

var slotsJogadores = [];

var pontuacoesPosicao = [];

var partidas = [];

var resultadosSlotPartida = [];

var participacoesJogadores = [];

// Contadores temporários de identificação

var proximoIdJogador = 1;

var proximoIdCampeonato = 1;

var proximoIdSlot = 1;

var proximoIdSlotJogador = 1;

var proximoIdPontuacao = 1;

var proximoIdPartida = 1;

var proximoIdResultado = 1;

var proximoIdParticipacao = 1;

/* ==================================================
   01. NAVEGAÇÃO ADMINISTRATIVA
   ================================================== */

function exibirSecao(idSecao) {

    var secoes = document.querySelectorAll(".secao-painel");

    var botoes = document.querySelectorAll(".menu-painel button");

    var secaoSelecionada = document.getElementById(idSecao);

    if (!secaoSelecionada) {
        return;
    }

    // Oculta todas as seções
    for (var i = 0; i < secoes.length; i++) {

        secoes[i].hidden = true;

    }

    // Remove o destaque de todos os botões
    for (var i = 0; i < botoes.length; i++) {

        botoes[i].classList.remove("ativo");

    }

    // Exibe a seção selecionada
    secaoSelecionada.hidden = false;

    // Destaca o botão correspondente
    for (var i = 0; i < botoes.length; i++) {

        if (botoes[i].getAttribute("onclick") ===
            "exibirSecao('" + idSecao + "')") {

            botoes[i].classList.add("ativo");

        }

    }

    // Retorna ao início da página
    window.scrollTo(0, 0);

}

/* ==================================================
   02. FUNÇÕES AUXILIARES
   ================================================== */

// Exibe uma mensagem administrativa
function exibirMensagemPainel(idElemento, mensagem, tipo) {

    var elemento = document.getElementById(idElemento);

    elemento.textContent = mensagem;

    elemento.className = "mensagem-painel " + tipo;

    elemento.hidden = false;

}

// Oculta e limpa uma mensagem administrativa
function ocultarMensagemPainel(idElemento) {

    var elemento = document.getElementById(idElemento);

    elemento.textContent = "";

    elemento.className = "mensagem-painel";

    elemento.hidden = true;

}

// Formata uma data para o padrão brasileiro
function formatarData(data) {

    if (!data) {
        return "--";
    }

    var partes = data.substring(0, 10).split("-");

    return partes[2] + "/" + partes[1] + "/" + partes[0];

}

// Formata a data e o horário de uma partida
function formatarDataHora(dataHora) {

    if (!dataHora) {
        return "--";
    }

    var data = dataHora.substring(0, 10);

    var horario = dataHora.substring(11, 16);

    return formatarData(data) + " às " + horario;

}

// Padroniza a apresentação das modalidades
function formatarModalidade(modalidade) {

    if (modalidade === "solo") {

        return "Solo";

    } else if (modalidade === "duo") {

        return "Duo";

    } else if (modalidade === "squad") {

        return "Squad";

    }

    return "--";

}

// Retorna a foto do jogador ou o avatar padrão
function obterFotoJogador(foto) {

    if (foto) {

        return foto;

    }

    return "../assets/imgs/jogadores/avatar-padrao.png";

}

// Protege textos utilizados na construção do HTML
function escaparHTML(valor) {

    if (valor === null || valor === undefined) {

        return "";

    }

    return String(valor)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

}

/* ==================================================
   03. VISÃO GERAL
   ================================================== */

// Atualiza os indicadores administrativos
function atualizarIndicadoresPainel() {

    var totalJogadores = jogadores.length;

    var totalCampeonatos = campeonatos.length;

    var totalNaoPublicados = 0;

    for (var i = 0; i < campeonatos.length; i++) {

        if (campeonatos[i].publicado === false) {

            totalNaoPublicados++;

        }

    }

    document.getElementById("total_jogadores").textContent =
        totalJogadores;

    document.getElementById("total_campeonatos").textContent =
        totalCampeonatos;

    document.getElementById("total_nao_publicados").textContent =
        totalNaoPublicados;

}

// Lista os cinco campeonatos mais recentes
function listarCampeonatosRecentes() {

    var tbody = document.getElementById("tbody_campeonatos_recentes");

    tbody.innerHTML = "";

    if (campeonatos.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="mensagem-tabela-painel">
                    Nenhum campeonato cadastrado.
                </td>
            </tr>
        `;

        return;

    }

    // Cria uma cópia do vetor original
    var campeonatosRecentes = campeonatos.slice();

    // Ordena pela data de início
    campeonatosRecentes.sort(function (a, b) {

        if (a.data_inicio < b.data_inicio) {
            return 1;
        }

        if (a.data_inicio > b.data_inicio) {
            return -1;
        }

        return b.id_campeonato - a.id_campeonato;

    });

    // Limita a listagem a cinco campeonatos
    campeonatosRecentes = campeonatosRecentes.slice(0, 5);

    for (var i = 0; i < campeonatosRecentes.length; i++) {

        var campeonato = campeonatosRecentes[i];

        var textoStatus = "Não publicado";

        var classeStatus = "nao-publicado";

        if (campeonato.publicado === true) {

            textoStatus = "Publicado";

            classeStatus = "publicado";

        }

        tbody.innerHTML += `
            <tr>
                <td>${escaparHTML(campeonato.nome)}</td>

                <td>${formatarModalidade(campeonato.modalidade)}</td>

                <td>${formatarData(campeonato.data_fim)}</td>

                <td>
                    <span class="status-painel ${classeStatus}">
                        ${textoStatus}
                    </span>
                </td>

                <td>
                    <button type="button"
                        class="botao-editar-painel"
                        onclick="exibirSecao('campeonatos')">
                        <i class="fa-solid fa-gear"></i>
                        Gerenciar
                    </button>
                </td>
            </tr>
        `;

    }

}

// Atualiza todos os componentes da Visão Geral
function atualizarVisaoGeral() {

    atualizarIndicadoresPainel();

    listarCampeonatosRecentes();

}


/* ==================================================
   04. GERENCIAMENTO DE JOGADORES
   ================================================== */

// Controle da foto selecionada

var fotoJogadorSelecionada = null;

var fotoJogadorPreview = null;

// Valida e exibe a foto selecionada
function visualizarFotoJogador() {

    var inputFoto = document.getElementById("foto_jogador_input");

    var arquivo = inputFoto.files[0];

    ocultarMensagemPainel("mensagem_jogador");

    if (!arquivo) {

        return;

    }

    // Validação do formato
    if (
        arquivo.type !== "image/jpeg" &&
        arquivo.type !== "image/png" &&
        arquivo.type !== "image/webp"
    ) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "Selecione uma imagem JPG, JPEG, PNG ou WEBP.",
            "erro"
        );

        inputFoto.value = "";

        return;

    }

    // Validação do tamanho máximo de 5 MB
    if (arquivo.size > 5 * 1024 * 1024) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "A foto deve possuir no máximo 5 MB.",
            "erro"
        );

        inputFoto.value = "";

        return;

    }

    // Armazena o arquivo selecionado
    fotoJogadorSelecionada = arquivo;

    // Aguarda a leitura da nova imagem
    fotoJogadorPreview = null;

    // Cria a pré-visualização
    var leitor = new FileReader();

    leitor.onload = function () {

        if (fotoJogadorSelecionada !== arquivo) {
            return;
        }

        fotoJogadorPreview = leitor.result;

        document.getElementById("preview_foto_jogador").src =
            fotoJogadorPreview;

        document.getElementById("btn_remover_foto").hidden =
            false;

    };

    leitor.onerror = function () {

    if (fotoJogadorSelecionada !== arquivo) {
        return;
    }

    removerFotoJogador();

    exibirMensagemPainel(
        "mensagem_jogador",
        "Não foi possível carregar a foto. Selecione novamente.",
        "erro"
    );

};

    leitor.readAsDataURL(arquivo);

}

// Remove a foto selecionada
function removerFotoJogador() {

    fotoJogadorSelecionada = null;

    fotoJogadorPreview = null;

    document.getElementById("foto_jogador_input").value = "";

    document.getElementById("preview_foto_jogador").src =
        obterFotoJogador(null);

    document.getElementById("btn_remover_foto").hidden = true;

    ocultarMensagemPainel("mensagem_jogador");

}

// Limpa e restaura o formulário de jogadores
function limparFormularioJogador() {

    // Limpa os campos
    document.getElementById("id_jogador_input").value = "";

    document.getElementById("nome_jogador_input").value = "";

    document.getElementById("nickname_jogador_input").value = "";

    document.getElementById("pubg_id_input").value = "";

    // Restaura a foto padrão
    removerFotoJogador();

    // Restaura o título do formulário
    document.getElementById("titulo_formulario_jogador").textContent =
        "CADASTRAR JOGADOR";

    // Restaura o texto do botão principal
    document.getElementById("texto_botao_jogador").textContent =
        "SALVAR JOGADOR";

    // Oculta o botão de cancelar edição
    document.getElementById("btn_cancelar_edicao_jogador").hidden =
        true;

}

// Valida, cadastra e atualiza os dados de um jogador
function salvarJogador() {

    ocultarMensagemPainel("mensagem_jogador");

    // Captura os valores do formulário
    var idJogador = Number(
        document.getElementById("id_jogador_input").value
    );
    var nome = document.getElementById("nome_jogador_input").value.trim();

    var nickname = document.getElementById("nickname_jogador_input").value.trim();

    var pubgId = document.getElementById("pubg_id_input").value.trim();

    // Validação do nickname obrigatório
    if (nickname === "") {

        exibirMensagemPainel(
            "mensagem_jogador",
            "Preencha o nickname do jogador.",
            "erro"
        );

        return;

    }

    // Validação do tamanho do nome
    if (nome.length > 100) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "O nome deve possuir no máximo 100 caracteres.",
            "erro"
        );

        return;

    }

    // Validação do tamanho do nickname
    if (nickname.length > 20) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "O nickname deve possuir no máximo 20 caracteres.",
            "erro"
        );

        return;

    }

    // Validação do tamanho do PUBG ID
    if (pubgId.length > 20) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "O PUBG ID deve possuir no máximo 20 caracteres.",
            "erro"
        );

        return;

    }

    // Verifica se o PUBG ID já está cadastrado
    if (pubgId !== "") {

        for (var i = 0; i < jogadores.length; i++) {

            if (
                jogadores[i].pubg_id === pubgId &&
                jogadores[i].id_jogador !== idJogador
            ) {

                exibirMensagemPainel(
                    "mensagem_jogador",
                    "Este PUBG ID já está cadastrado.",
                    "erro"
                );

                return;

            }

        }

    }

    // Aguarda a leitura da foto, caso necessário
    if (fotoJogadorSelecionada !== null &&
        fotoJogadorPreview === null) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "Aguarde o carregamento da foto.",
            "aviso"
        );

        return;

    }

    var mensagemSucesso = "";

    // Verifica se é um novo cadastro
    if (idJogador === 0) {

        var novoJogador = {

            id_jogador: proximoIdJogador,

            nome: nome === "" ? null : nome,

            nickname: nickname,

            pubg_id: pubgId === "" ? null : pubgId,

            foto: fotoJogadorPreview

        };

        jogadores.push(novoJogador);

        proximoIdJogador++;

        mensagemSucesso = "Jogador cadastrado com sucesso!";

    } else {

        // Localiza o jogador que será atualizado
        var indiceJogador = -1;

        for (var i = 0; i < jogadores.length; i++) {

            if (jogadores[i].id_jogador === idJogador) {

                indiceJogador = i;

                break;

            }

        }

        if (indiceJogador === -1) {

            exibirMensagemPainel(
                "mensagem_jogador",
                "Jogador não encontrado.",
                "erro"
            );

            return;

        }

        // Atualiza os dados do jogador existente
        jogadores[indiceJogador].nome =
            nome === "" ? null : nome;

        jogadores[indiceJogador].nickname =
            nickname;

        jogadores[indiceJogador].pubg_id =
            pubgId === "" ? null : pubgId;

        jogadores[indiceJogador].foto =
            fotoJogadorPreview;

        mensagemSucesso = "Jogador atualizado com sucesso!";

    }

    // Limpa o formulário
    limparFormularioJogador();

    // Atualiza a tabela de jogadores
    listarJogadores();

    // Atualiza a Visão Geral
    atualizarVisaoGeral();

    // Exibe a mensagem de sucesso
    exibirMensagemPainel(
        "mensagem_jogador",
        mensagemSucesso,
        "sucesso"
    );

}

// Lista os jogadores cadastrados
function listarJogadores() {

    var tbody = document.getElementById("tbody_jogadores");

    var pesquisa = document.getElementById("pesquisa_jogador_input")
        .value.trim().toLowerCase();

    tbody.innerHTML = "";

    // Verifica se existem jogadores cadastrados
    if (jogadores.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="mensagem-tabela-painel">
                    Nenhum jogador cadastrado.
                </td>
            </tr>
        `;

        return;

    }

    // Vetor temporário para os jogadores encontrados
    var jogadoresOrdenados = [];

    // Filtra os jogadores conforme a pesquisa
    for (var i = 0; i < jogadores.length; i++) {

        var jogador = jogadores[i];

        var nickname = jogador.nickname.toLowerCase();

        var nome = (jogador.nome || "").toLowerCase();

        var pubgId = (jogador.pubg_id || "").toLowerCase();

        if (
            nickname.includes(pesquisa) ||
            nome.includes(pesquisa) ||
            pubgId.includes(pesquisa)
        ) {

            jogadoresOrdenados.push(jogador);

        }

    }

    // Verifica se a pesquisa encontrou algum jogador
    if (jogadoresOrdenados.length === 0) {

        tbody.innerHTML = `
        <tr>
            <td colspan="5" class="mensagem-tabela-painel">
                Nenhum jogador encontrado.
            </td>
        </tr>
    `;

        return;

    }

    // Ordena os jogadores pelo nickname
    jogadoresOrdenados.sort(function (a, b) {

        return a.nickname.localeCompare(b.nickname, "pt-BR");

    });

    // Percorre os jogadores cadastrados
    for (var i = 0; i < jogadoresOrdenados.length; i++) {

        var jogador = jogadoresOrdenados[i];

        tbody.innerHTML += `
            <tr>

                <td>
                    <img
                        src="${escaparHTML(obterFotoJogador(jogador.foto))}"
                        alt="Foto de ${escaparHTML(jogador.nickname)}"
                        class="foto-jogador-tabela">
                </td>

                <td>
                    ${escaparHTML(jogador.nickname)}
                </td>

                <td>
                    ${escaparHTML(jogador.nome || "--")}
                </td>

                <td>
                    ${escaparHTML(jogador.pubg_id || "--")}
                </td>

                <td>
                    <div class="acoes-tabela-painel">

                        <button
                            type="button"
                            class="botao-editar-painel"
                            title="Editar jogador"
                            aria-label="Editar jogador"
                            onclick="editarJogador(${jogador.id_jogador})">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            type="button"
                            class="botao-excluir-painel"
                            title="Excluir jogador"
                            aria-label="Excluir jogador"
                            onclick="excluirJogador(${jogador.id_jogador})">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>
                </td>

            </tr>
        `;

    }

}

// Atualiza a listagem conforme o termo pesquisado
function filtrarJogadores() {

    listarJogadores();

}

// Carrega os dados de um jogador para edição
function editarJogador(idJogador) {

    var jogadorEncontrado = null;

    // Localiza o jogador pelo identificador
    for (var i = 0; i < jogadores.length; i++) {

        if (jogadores[i].id_jogador === idJogador) {

            jogadorEncontrado = jogadores[i];

            break;

        }

    }

    // Verifica se o jogador existe
    if (jogadorEncontrado === null) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "Jogador não encontrado.",
            "erro"
        );

        return;

    }

    // Limpa os dados anteriores do formulário
    limparFormularioJogador();

    // Preenche os campos com os dados cadastrados
    document.getElementById("id_jogador_input").value =
        jogadorEncontrado.id_jogador;

    document.getElementById("nome_jogador_input").value =
        jogadorEncontrado.nome || "";

    document.getElementById("nickname_jogador_input").value =
        jogadorEncontrado.nickname;

    document.getElementById("pubg_id_input").value =
        jogadorEncontrado.pubg_id || "";

    // Recupera a foto cadastrada
    fotoJogadorPreview = jogadorEncontrado.foto;

    document.getElementById("preview_foto_jogador").src =
        obterFotoJogador(jogadorEncontrado.foto);

    document.getElementById("btn_remover_foto").hidden =
        !jogadorEncontrado.foto;

    // Altera o formulário para o modo de edição
    document.getElementById("titulo_formulario_jogador").textContent =
        "EDITAR JOGADOR";

    document.getElementById("texto_botao_jogador").textContent =
        "SALVAR ALTERAÇÕES";

    document.getElementById("btn_cancelar_edicao_jogador").hidden =
        false;

    // Retorna ao formulário
    document.getElementById("titulo_formulario_jogador")
        .scrollIntoView({ behavior: "smooth" });

}

// Exclui um jogador respeitando a integridade dos registros
function excluirJogador(idJogador) {

    ocultarMensagemPainel("mensagem_jogador");

    var indiceJogador = -1;

    // Localiza o jogador pelo identificador
    for (var i = 0; i < jogadores.length; i++) {

        if (jogadores[i].id_jogador === idJogador) {

            indiceJogador = i;

            break;

        }

    }

    // Verifica se o jogador existe
    if (indiceJogador === -1) {

        exibirMensagemPainel(
            "mensagem_jogador",
            "Jogador não encontrado.",
            "erro"
        );

        return;

    }

    // Verifica se o jogador está vinculado a algum slot
    for (var i = 0; i < slotsJogadores.length; i++) {

        if (slotsJogadores[i].id_jogador === idJogador) {

            exibirMensagemPainel(
                "mensagem_jogador",
                "Não é possível excluir este jogador, pois ele está vinculado a um campeonato.",
                "erro"
            );

            return;

        }

    }

    // Recupera o nickname do jogador
    var nickname = jogadores[indiceJogador].nickname;

    // Solicita a confirmação da exclusão
    var confirmacao = confirm(
        "Tem certeza de que deseja excluir o jogador " +
        nickname +
        "? Esta ação não poderá ser desfeita."
    );

    // Interrompe a exclusão caso seja cancelada
    if (confirmacao === false) {

        return;

    }

    // Remove o jogador do vetor
    jogadores.splice(indiceJogador, 1);

    // Verifica se o jogador excluído estava em edição
    var idEmEdicao = Number(
        document.getElementById("id_jogador_input").value
    );

    if (idEmEdicao === idJogador) {

        limparFormularioJogador();

    }

    // Atualiza a tabela de jogadores
    listarJogadores();

    // Atualiza os indicadores administrativos
    atualizarVisaoGeral();

    // Exibe a mensagem de sucesso
    exibirMensagemPainel(
        "mensagem_jogador",
        "Jogador excluído com sucesso!",
        "sucesso"
    );

}





/* ==================================================
   INICIALIZAÇÃO DO PAINEL
   ================================================== */

atualizarVisaoGeral();

listarJogadores();
