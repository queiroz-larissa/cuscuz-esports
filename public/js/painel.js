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

    carregarSlotsCampeonato();

    atualizarDependenciasSlots();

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

    carregarSlotsCampeonato();

    atualizarDependenciasSlots();

    // Exibe a mensagem de sucesso
    exibirMensagemPainel(
        "mensagem_jogador",
        "Jogador excluído com sucesso!",
        "sucesso"
    );

}


/* ==================================================
   05. GERENCIAMENTO DE CAMPEONATOS
   ================================================== */

// Limpa e restaura o formulário
function limparFormularioCampeonato() {

    document.getElementById("id_campeonato_input").value = "";
    document.getElementById("nome_campeonato_input").value = "";
    document.getElementById("modalidade_campeonato_input").value = "";
    document.getElementById("data_inicio_input").value = "";
    document.getElementById("data_fim_input").value = "";

    document.getElementById("texto_botao_campeonato").textContent =
        "SALVAR CAMPEONATO";

    document.getElementById("btn_cancelar_edicao_campeonato").hidden =
        true;

    ocultarMensagemPainel("mensagem_campeonato");

}


// Valida, cadastra e atualiza campeonatos
function salvarCampeonato() {

    ocultarMensagemPainel("mensagem_campeonato");

    var idCampeonato = Number(
        document.getElementById("id_campeonato_input").value
    );

    var nome = document.getElementById("nome_campeonato_input")
        .value.trim();

    var modalidade = document.getElementById(
        "modalidade_campeonato_input"
    ).value;

    var dataInicio = document.getElementById("data_inicio_input").value;

    var dataFim = document.getElementById("data_fim_input").value;

    // Validação dos campos obrigatórios
    if (nome === "" || modalidade === "" || dataInicio === "") {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "Preencha todos os campos obrigatórios.",
            "erro"
        );

        return;

    }

    if (nome.length > 100) {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "O nome deve possuir no máximo 100 caracteres.",
            "erro"
        );

        return;

    }

    // Validação da modalidade
    if (
        modalidade !== "solo" &&
        modalidade !== "duo" &&
        modalidade !== "squad"
    ) {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "Selecione uma modalidade válida.",
            "erro"
        );

        return;

    }

    // Validação das datas
    if (dataFim !== "" && dataFim < dataInicio) {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "A data de encerramento não pode ser anterior à data de início.",
            "erro"
        );

        return;

    }

    var mensagemSucesso = "";

    // Cadastro de um novo campeonato
    if (idCampeonato === 0) {

        var novoCampeonato = {

            id_campeonato: proximoIdCampeonato,
            nome: nome,
            modalidade: modalidade,
            data_inicio: dataInicio,
            data_fim: dataFim === "" ? null : dataFim,
            publicado: false

        };

        campeonatos.push(novoCampeonato);

        proximoIdCampeonato++;

        mensagemSucesso = "Campeonato cadastrado com sucesso!";

    } else {

        // Localiza o campeonato em edição
        var indiceCampeonato = -1;

        for (var i = 0; i < campeonatos.length; i++) {

            if (campeonatos[i].id_campeonato === idCampeonato) {

                indiceCampeonato = i;
                break;

            }

        }

        if (indiceCampeonato === -1) {

            exibirMensagemPainel(
                "mensagem_campeonato",
                "Campeonato não encontrado.",
                "erro"
            );

            return;

        }

        var campeonato = campeonatos[indiceCampeonato];

        // Impede a alteração da modalidade após cadastrar slots
        if (campeonato.modalidade !== modalidade) {

            for (var i = 0; i < slotsCampeonato.length; i++) {

                if (
                    slotsCampeonato[i].id_campeonato === idCampeonato
                ) {

                    exibirMensagemPainel(
                        "mensagem_campeonato",
                        "Não é possível alterar a modalidade de um campeonato que possui slots cadastrados.",
                        "erro"
                    );

                    return;

                }

            }

        }

        // Valida as datas das partidas existentes
        for (var i = 0; i < partidas.length; i++) {

            if (partidas[i].id_campeonato === idCampeonato) {

                var dataPartida = partidas[i].data_hora.substring(0, 10);

                if (
                    dataPartida < dataInicio ||
                    (dataFim !== "" && dataPartida > dataFim)
                ) {

                    exibirMensagemPainel(
                        "mensagem_campeonato",
                        "As novas datas não podem deixar partidas cadastradas fora do período do campeonato.",
                        "erro"
                    );

                    return;

                }

            }

        }

        // Protege os campeonatos publicados
        if (campeonato.publicado === true) {

            if (dataFim === "") {

                exibirMensagemPainel(
                    "mensagem_campeonato",
                    "Um campeonato publicado deve possuir data de encerramento.",
                    "erro"
                );

                return;

            }

            var hoje = new Date();

            var dataAtual =
                hoje.getFullYear() + "-" +
                String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
                String(hoje.getDate()).padStart(2, "0");

            if (dataFim > dataAtual) {

                exibirMensagemPainel(
                    "mensagem_campeonato",
                    "Um campeonato publicado não pode possuir encerramento futuro.",
                    "erro"
                );

                return;

            }

            var confirmacao = confirm(
                "Este campeonato já está publicado. Deseja salvar as alterações?"
            );

            if (confirmacao === false) {
                return;
            }

        }

        // Atualiza os dados existentes
        campeonato.nome = nome;
        campeonato.modalidade = modalidade;
        campeonato.data_inicio = dataInicio;
        campeonato.data_fim = dataFim === "" ? null : dataFim;

        mensagemSucesso = "Campeonato atualizado com sucesso!";

    }

    limparFormularioCampeonato();

    listarCampeonatos();

    atualizarSeletoresCampeonatos();

    atualizarVisaoGeral();

    exibirMensagemPainel(
        "mensagem_campeonato",
        mensagemSucesso,
        "sucesso"
    );

}


// Lista os campeonatos cadastrados
function listarCampeonatos() {

    var tbody = document.getElementById("tbody_campeonatos");

    tbody.innerHTML = "";

    if (campeonatos.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="mensagem-tabela-painel">
                    Nenhum campeonato cadastrado.
                </td>
            </tr>
        `;

        return;

    }

    var campeonatosOrdenados = campeonatos.slice();

    // Ordena do mais recente para o mais antigo
    campeonatosOrdenados.sort(function (a, b) {

        if (a.data_inicio < b.data_inicio) {
            return 1;
        }

        if (a.data_inicio > b.data_inicio) {
            return -1;
        }

        return b.id_campeonato - a.id_campeonato;

    });

    for (var i = 0; i < campeonatosOrdenados.length; i++) {

        var campeonato = campeonatosOrdenados[i];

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

                <td>${formatarData(campeonato.data_inicio)}</td>

                <td>${formatarData(campeonato.data_fim)}</td>

                <td>
                    <span class="status-painel ${classeStatus}">
                        ${textoStatus}
                    </span>
                </td>

                <td>
                    <div class="acoes-tabela-painel">

                        <button
                            type="button"
                            class="botao-editar-painel"
                            title="Editar campeonato"
                            aria-label="Editar campeonato"
                            onclick="editarCampeonato(${campeonato.id_campeonato})">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            type="button"
                            class="botao-excluir-painel"
                            title="Excluir campeonato"
                            aria-label="Excluir campeonato"
                            onclick="excluirCampeonato(${campeonato.id_campeonato})">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>
                </td>

            </tr>
        `;

    }

}


// Carrega os dados para edição
function editarCampeonato(idCampeonato) {

    var campeonatoEncontrado = null;

    for (var i = 0; i < campeonatos.length; i++) {

        if (campeonatos[i].id_campeonato === idCampeonato) {

            campeonatoEncontrado = campeonatos[i];
            break;

        }

    }

    if (campeonatoEncontrado === null) {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "Campeonato não encontrado.",
            "erro"
        );

        return;

    }

    limparFormularioCampeonato();

    document.getElementById("id_campeonato_input").value =
        campeonatoEncontrado.id_campeonato;

    document.getElementById("nome_campeonato_input").value =
        campeonatoEncontrado.nome;

    document.getElementById("modalidade_campeonato_input").value =
        campeonatoEncontrado.modalidade;

    document.getElementById("data_inicio_input").value =
        campeonatoEncontrado.data_inicio;

    document.getElementById("data_fim_input").value =
        campeonatoEncontrado.data_fim || "";

    document.getElementById("texto_botao_campeonato").textContent =
        "SALVAR ALTERAÇÕES";

    document.getElementById("btn_cancelar_edicao_campeonato").hidden =
        false;

    document.getElementById("nome_campeonato_input")
        .scrollIntoView({ behavior: "smooth", block: "center" });

}


// Exclui um campeonato respeitando seus relacionamentos
function excluirCampeonato(idCampeonato) {

    ocultarMensagemPainel("mensagem_campeonato");

    var indiceCampeonato = -1;

    for (var i = 0; i < campeonatos.length; i++) {

        if (campeonatos[i].id_campeonato === idCampeonato) {

            indiceCampeonato = i;
            break;

        }

    }

    if (indiceCampeonato === -1) {

        exibirMensagemPainel(
            "mensagem_campeonato",
            "Campeonato não encontrado.",
            "erro"
        );

        return;

    }

    // Verifica se existem slots vinculados
    for (var i = 0; i < slotsCampeonato.length; i++) {

        if (slotsCampeonato[i].id_campeonato === idCampeonato) {

            exibirMensagemPainel(
                "mensagem_campeonato",
                "Exclua os slots vinculados antes de excluir o campeonato.",
                "erro"
            );

            return;

        }

    }

    // Verifica se existem partidas vinculadas
    for (var i = 0; i < partidas.length; i++) {

        if (partidas[i].id_campeonato === idCampeonato) {

            exibirMensagemPainel(
                "mensagem_campeonato",
                "Exclua as partidas vinculadas antes de excluir o campeonato.",
                "erro"
            );

            return;

        }

    }

    var campeonato = campeonatos[indiceCampeonato];

    var confirmacao = confirm(
        "Tem certeza de que deseja excluir o campeonato " +
        campeonato.nome +
        "? Sua tabela de pontuação também será excluída."
    );

    if (confirmacao === false) {
        return;
    }

    // Remove a configuração de pontuação do campeonato
    for (var i = pontuacoesPosicao.length - 1; i >= 0; i--) {

        if (pontuacoesPosicao[i].id_campeonato === idCampeonato) {

            pontuacoesPosicao.splice(i, 1);

        }

    }

    // Remove o campeonato
    campeonatos.splice(indiceCampeonato, 1);

    var idEmEdicao = Number(
        document.getElementById("id_campeonato_input").value
    );

    if (idEmEdicao === idCampeonato) {

        limparFormularioCampeonato();

    }

    listarCampeonatos();

    atualizarSeletoresCampeonatos();

    atualizarVisaoGeral();

    exibirMensagemPainel(
        "mensagem_campeonato",
        "Campeonato excluído com sucesso!",
        "sucesso"
    );

}


// Atualiza os seletores das seções administrativas
function atualizarSeletoresCampeonatos() {

    var idsSeletores = [

        "campeonato_pontuacao_select",
        "campeonato_slots_select",
        "campeonato_partidas_select",
        "campeonato_publicacao_select"

    ];

    for (var i = 0; i < idsSeletores.length; i++) {

        var seletor = document.getElementById(idsSeletores[i]);

        var valorAnterior = seletor.value;

        seletor.innerHTML = `
            <option value="">Selecione um campeonato</option>
        `;

        for (var j = 0; j < campeonatos.length; j++) {

            var campeonato = campeonatos[j];

            seletor.innerHTML += `
                <option value="${campeonato.id_campeonato}">
                    ${escaparHTML(campeonato.nome)}
                    - ${formatarModalidade(campeonato.modalidade)}
                </option>
            `;

        }

        // Preserva a seleção anterior, caso ainda exista
        seletor.value = valorAnterior;

        if (seletor.selectedIndex === -1) {

            seletor.value = "";

        }

        // Atualiza os componentes já implementados
        if (
            idsSeletores[i] === "campeonato_pontuacao_select" &&
            typeof carregarPontuacaoPosicao === "function"
        ) {
            carregarPontuacaoPosicao();
        }

        if (
            idsSeletores[i] === "campeonato_slots_select" &&
            typeof carregarSlotsCampeonato === "function"
        ) {
            carregarSlotsCampeonato();
        }

        if (
            idsSeletores[i] === "campeonato_partidas_select" &&
            typeof carregarPartidasCampeonato === "function"
        ) {
            carregarPartidasCampeonato();
        }

        if (
            idsSeletores[i] === "campeonato_publicacao_select" &&
            typeof carregarPublicacao === "function"
        ) {
            carregarPublicacao();
        }

    }

}


/* ==================================================
   06. PONTUAÇÃO POR POSIÇÃO
   ================================================== */

// Configuração padrão de PP
var pontuacaoPadrao = [10, 6, 5, 4, 3, 2, 1, 1];


// Consulta os pontos de uma determinada colocação
function obterPontosPosicao(idCampeonato, colocacao) {

    // A partir da nona posição, a pontuação é zero
    if (colocacao >= 9) {

        return 0;

    }

    for (var i = 0; i < pontuacoesPosicao.length; i++) {

        var pontuacao = pontuacoesPosicao[i];

        if (
            pontuacao.id_campeonato === idCampeonato &&
            pontuacao.colocacao === colocacao
        ) {

            return pontuacao.pontos;

        }

    }

    // Indica que a pontuação ainda não foi configurada
    return null;

}


// Carrega a tabela de pontuação do campeonato selecionado
function carregarPontuacaoPosicao() {

    ocultarMensagemPainel("mensagem_pontuacao");

    var idCampeonato = Number(
        document.getElementById("campeonato_pontuacao_select").value
    );

    var tbody = document.getElementById("tbody_pontuacao_posicao");

    var botaoSalvar = document.getElementById("btn_salvar_pontuacao");

    tbody.innerHTML = "";

    // Nenhum campeonato selecionado
    if (idCampeonato === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="2" class="mensagem-tabela-painel">
                    Selecione um campeonato para configurar a pontuação.
                </td>
            </tr>
        `;

        botaoSalvar.disabled = true;

        return;

    }

    botaoSalvar.disabled = false;

    // Gera as oito posições editáveis
    for (var i = 0; i < pontuacaoPadrao.length; i++) {

        var colocacao = i + 1;

        var pontos = obterPontosPosicao(
            idCampeonato,
            colocacao
        );

        // Utiliza o padrão caso não exista configuração salva
        if (pontos === null) {

            pontos = pontuacaoPadrao[i];

        }

        tbody.innerHTML += `
            <tr>

                <td>${colocacao}º lugar</td>

                <td>
                    <input
                        type="number"
                        id="pp_posicao_${colocacao}"
                        aria-label="Pontos da posição ${colocacao}"
                        min="0"
                        max="2147483647"
                        step="1"
                        value="${pontos}"
                        required>
                </td>

            </tr>
        `;

    }

    // Posições que não recebem pontos
    tbody.innerHTML += `
        <tr>

            <td>9º lugar em diante</td>

            <td>0</td>

        </tr>
    `;

}


// Valida e salva a configuração de pontuação
function salvarPontuacaoPosicao() {

    ocultarMensagemPainel("mensagem_pontuacao");

    var idCampeonato = Number(
        document.getElementById("campeonato_pontuacao_select").value
    );

    if (idCampeonato === 0) {

        exibirMensagemPainel(
            "mensagem_pontuacao",
            "Selecione um campeonato.",
            "erro"
        );

        return;

    }

    // Localiza o campeonato
    var campeonatoEncontrado = null;

    for (var i = 0; i < campeonatos.length; i++) {

        if (campeonatos[i].id_campeonato === idCampeonato) {

            campeonatoEncontrado = campeonatos[i];

            break;

        }

    }

    if (campeonatoEncontrado === null) {

        exibirMensagemPainel(
            "mensagem_pontuacao",
            "Campeonato não encontrado.",
            "erro"
        );

        return;

    }

    // Armazena temporariamente os valores validados
    var novosPontos = [];

    for (var i = 1; i <= 8; i++) {

        var valor = document.getElementById(
            "pp_posicao_" + i
        ).value;

        var pontos = Number(valor);

        if (
            valor.trim() === "" ||
            !Number.isInteger(pontos) ||
            pontos < 0 ||
            pontos > 2147483647
        ) {

            exibirMensagemPainel(
                "mensagem_pontuacao",
                "Informe uma pontuação inteira e válida para a posição " +
                i + ".",
                "erro"
            );

            return;

        }

        novosPontos.push(pontos);

    }

    // Verifica se o campeonato já possui resultados
    var possuiResultados = false;

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        if (
            resultadosSlotPartida[i].id_campeonato === idCampeonato
        ) {

            possuiResultados = true;

            break;

        }

    }

    // Confirma alterações que afetam resultados existentes
    if (campeonatoEncontrado.publicado === true) {

        var confirmacao = confirm(
            "Este campeonato já está publicado. Alterar a pontuação poderá modificar a classificação geral. Deseja continuar?"
        );

        if (confirmacao === false) {

            return;

        }

    } else if (possuiResultados === true) {

        var confirmacao = confirm(
            "Este campeonato já possui resultados registrados. Alterar a pontuação poderá modificar a classificação geral. Deseja continuar?"
        );

        if (confirmacao === false) {

            return;

        }

    }

    // Cadastra ou atualiza cada posição
    for (var i = 0; i < novosPontos.length; i++) {

        var colocacao = i + 1;

        var indicePontuacao = -1;

        for (var j = 0; j < pontuacoesPosicao.length; j++) {

            if (
                pontuacoesPosicao[j].id_campeonato === idCampeonato &&
                pontuacoesPosicao[j].colocacao === colocacao
            ) {

                indicePontuacao = j;

                break;

            }

        }

        // Cadastra uma nova configuração
        if (indicePontuacao === -1) {

            var novaPontuacao = {

                id_pontuacao_posicao: proximoIdPontuacao,
                id_campeonato: idCampeonato,
                colocacao: colocacao,
                pontos: novosPontos[i]

            };

            pontuacoesPosicao.push(novaPontuacao);

            proximoIdPontuacao++;

        } else {

            // Atualiza a configuração existente
            pontuacoesPosicao[indicePontuacao].pontos =
                novosPontos[i];

        }

    }

    carregarPontuacaoPosicao();

    // Atualiza os resultados quando o módulo estiver disponível
    if (typeof carregarResultadosPartida === "function") {

        carregarResultadosPartida();

    }

    // Atualiza a prévia quando o módulo estiver disponível
    if (typeof carregarPublicacao === "function") {

        carregarPublicacao();

    }

    exibirMensagemPainel(
        "mensagem_pontuacao",
        "Pontuação por posição salva com sucesso!",
        "sucesso"
    );

}


/* ==================================================
   07. GERENCIAMENTO DE SLOTS E EQUIPES
   ================================================== */

// Retorna o campeonato pelo identificador
function obterCampeonato(idCampeonato) {

    for (var i = 0; i < campeonatos.length; i++) {

        if (campeonatos[i].id_campeonato === idCampeonato) {

            return campeonatos[i];

        }

    }

    return null;

}


// Retorna o jogador pelo identificador
function obterJogador(idJogador) {

    for (var i = 0; i < jogadores.length; i++) {

        if (jogadores[i].id_jogador === idJogador) {

            return jogadores[i];

        }

    }

    return null;

}


// Retorna a quantidade máxima de integrantes
function obterLimiteIntegrantes(modalidade) {

    if (modalidade === "solo") {
        return 1;
    }

    if (modalidade === "duo") {
        return 2;
    }

    if (modalidade === "squad") {
        return 4;
    }

    return 0;

}


// Retorna os vínculos dos integrantes de um slot
function obterIntegrantesSlot(idSlot) {

    var integrantes = [];

    for (var i = 0; i < slotsJogadores.length; i++) {

        if (
            slotsJogadores[i].id_slot_campeonato === idSlot
        ) {

            integrantes.push(slotsJogadores[i]);

        }

    }

    return integrantes;

}


// Verifica se o jogador pertence a outro slot
function jogadorVinculadoOutroSlot(
    idJogador,
    idCampeonato,
    idSlotAtual
) {

    for (var i = 0; i < slotsJogadores.length; i++) {

        var vinculo = slotsJogadores[i];

        if (
            vinculo.id_jogador === idJogador &&
            vinculo.id_campeonato === idCampeonato &&
            vinculo.id_slot_campeonato !== idSlotAtual
        ) {

            return true;

        }

    }

    return false;

}


// Verifica se o slot possui resultados registrados
function slotPossuiResultados(idSlot) {

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        if (
            resultadosSlotPartida[i].id_slot_campeonato === idSlot
        ) {

            return true;

        }

    }

    return false;

}


// Carrega os slots do campeonato selecionado
function carregarSlotsCampeonato() {

    limparFormularioSlot();

    listarSlots();

}


// Gera os campos de seleção dos integrantes
function gerarCamposIntegrantes(idSlot) {

    var container = document.getElementById(
        "campos_integrantes_slot"
    );

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    var campeonato = obterCampeonato(idCampeonato);

    container.innerHTML = "";

    if (campeonato === null) {

        return;

    }

    var limite = obterLimiteIntegrantes(
        campeonato.modalidade
    );

    var integrantesAtuais = obterIntegrantesSlot(idSlot);

    var jogadoresOrdenados = jogadores.slice();

    jogadoresOrdenados.sort(function (a, b) {

        return a.nickname.localeCompare(b.nickname, "pt-BR");

    });

    var campos = `
        <h3 class="titulo-integrantes-slot">
            INTEGRANTES DO SLOT
        </h3>

        <div class="grade-integrantes-slot">
    `;

    for (var i = 0; i < limite; i++) {

        var obrigatorio = i === 0 ? "required" : "";

        var textoCampo = i === 0
            ? "Jogador 1 *"
            : "Jogador " + (i + 1) + " (opcional)";

        var idSelecionado = 0;

        if (integrantesAtuais[i]) {

            idSelecionado = integrantesAtuais[i].id_jogador;

        }

        campos += `
            <div class="campo-painel">

                <label for="integrante_slot_${i + 1}">
                    ${textoCampo}
                </label>

                <select
                    id="integrante_slot_${i + 1}"
                    ${obrigatorio}>

                    <option value="">
                        Selecione um jogador
                    </option>
        `;

        for (var j = 0; j < jogadoresOrdenados.length; j++) {

            var jogador = jogadoresOrdenados[j];

            // Não oferece jogadores de outros slots
            if (
                jogadorVinculadoOutroSlot(
                    jogador.id_jogador,
                    idCampeonato,
                    idSlot
                )
            ) {

                continue;

            }

            var selecionado = "";

            if (jogador.id_jogador === idSelecionado) {

                selecionado = "selected";

            }

            campos += `
                <option
                    value="${jogador.id_jogador}"
                    ${selecionado}>

                    ${escaparHTML(jogador.nickname)}

                </option>
            `;

        }

        campos += `
                </select>

            </div>
        `;

    }

    campos += `</div>`;

    container.innerHTML = campos;

}


// Limpa e restaura o formulário de slots
function limparFormularioSlot() {

    ocultarMensagemPainel("mensagem_slot");

    document.getElementById("id_slot_input").value = "";

    document.getElementById("numero_slot_input").value = "";

    document.getElementById("titulo_formulario_slot")
        .textContent = "CADASTRAR SLOT";

    document.getElementById("texto_botao_slot")
        .textContent = "SALVAR SLOT";

    document.getElementById("btn_cancelar_edicao_slot")
        .hidden = true;

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    var campeonato = obterCampeonato(idCampeonato);

    var botaoSalvar = document.getElementById(
        "btn_salvar_slot"
    );

    if (campeonato === null) {

        document.getElementById("modalidade_slots")
            .textContent = "--";

        document.getElementById("campos_integrantes_slot")
            .innerHTML = "";

        botaoSalvar.disabled = true;

        return;

    }

    document.getElementById("modalidade_slots")
        .textContent = formatarModalidade(
            campeonato.modalidade
        );

    botaoSalvar.disabled = false;

    gerarCamposIntegrantes(0);

}


// Cadastra ou atualiza um slot
function salvarSlot() {

    ocultarMensagemPainel("mensagem_slot");

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    var idSlot = Number(
        document.getElementById("id_slot_input").value
    );

    var numeroInformado = document.getElementById(
        "numero_slot_input"
    ).value;

    var numeroSlot = Number(numeroInformado);

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        exibirMensagemPainel(
            "mensagem_slot",
            "Selecione um campeonato.",
            "erro"
        );

        return;

    }

    // Valida o número do slot
    if (
        numeroInformado.trim() === "" ||
        !Number.isInteger(numeroSlot) ||
        numeroSlot < 2 ||
        numeroSlot > 2147483647
    ) {

        exibirMensagemPainel(
            "mensagem_slot",
            "Informe um número inteiro de slot a partir de 2.",
            "erro"
        );

        return;

    }

    // Verifica a duplicidade do número
    for (var i = 0; i < slotsCampeonato.length; i++) {

        var slot = slotsCampeonato[i];

        if (
            slot.id_campeonato === idCampeonato &&
            slot.numero_slot === numeroSlot &&
            slot.id_slot_campeonato !== idSlot
        ) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Este número de slot já está cadastrado neste campeonato.",
                "erro"
            );

            return;

        }

    }

    var limite = obterLimiteIntegrantes(
        campeonato.modalidade
    );

    var integrantesSelecionados = [];

    // Valida os integrantes
    for (var i = 1; i <= limite; i++) {

        var idJogador = Number(
            document.getElementById(
                "integrante_slot_" + i
            ).value
        );

        // O primeiro integrante é obrigatório
        if (i === 1 && idJogador === 0) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Selecione pelo menos um jogador.",
                "erro"
            );

            return;

        }

        // Ignora campos opcionais vazios
        if (idJogador === 0) {

            continue;

        }

        if (obterJogador(idJogador) === null) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Um dos jogadores selecionados não existe.",
                "erro"
            );

            return;

        }

        // Impede jogadores repetidos no mesmo slot
        if (integrantesSelecionados.includes(idJogador)) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Um jogador não pode ser selecionado mais de uma vez.",
                "erro"
            );

            return;

        }

        // Impede jogadores em dois slots do campeonato
        if (
            jogadorVinculadoOutroSlot(
                idJogador,
                idCampeonato,
                idSlot
            )
        ) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Um dos jogadores já pertence a outro slot deste campeonato.",
                "erro"
            );

            return;

        }

        integrantesSelecionados.push(idJogador);

    }

    var slotEncontrado = null;

    // Valida a edição
    if (idSlot !== 0) {

        for (var i = 0; i < slotsCampeonato.length; i++) {

            if (
                slotsCampeonato[i].id_slot_campeonato === idSlot &&
                slotsCampeonato[i].id_campeonato === idCampeonato
            ) {

                slotEncontrado = slotsCampeonato[i];

                break;

            }

        }

        if (slotEncontrado === null) {

            exibirMensagemPainel(
                "mensagem_slot",
                "Slot não encontrado.",
                "erro"
            );

            return;

        }

        // Preserva os integrantes vinculados ao histórico
        if (slotPossuiResultados(idSlot)) {

            var integrantesAtuais = obterIntegrantesSlot(idSlot);

            var alterouIntegrantes =
                integrantesAtuais.length !==
                integrantesSelecionados.length;

            for (var i = 0; i < integrantesAtuais.length; i++) {

                if (
                    !integrantesSelecionados.includes(
                        integrantesAtuais[i].id_jogador
                    )
                ) {

                    alterouIntegrantes = true;

                }

            }

            if (alterouIntegrantes === true) {

                exibirMensagemPainel(
                    "mensagem_slot",
                    "Não é possível alterar os integrantes de um slot que possui resultados registrados.",
                    "erro"
                );

                return;

            }

        }

    }

    // Confirma alterações em campeonatos publicados
    if (campeonato.publicado === true) {

        var confirmacao = confirm(
            "Este campeonato já está publicado. Deseja continuar?"
        );

        if (confirmacao === false) {

            return;

        }

    }

    var mensagemSucesso = "";

    // Cadastro de um novo slot
    if (idSlot === 0) {

        idSlot = proximoIdSlot;

        var novoSlot = {

            id_slot_campeonato: idSlot,
            id_campeonato: idCampeonato,
            numero_slot: numeroSlot

        };

        slotsCampeonato.push(novoSlot);

        proximoIdSlot++;

        mensagemSucesso = "Slot cadastrado com sucesso!";

    } else {

        slotEncontrado.numero_slot = numeroSlot;

        mensagemSucesso = "Slot atualizado com sucesso!";

    }

    // Remove somente os vínculos que deixaram de existir
    for (var i = slotsJogadores.length - 1; i >= 0; i--) {

        var vinculo = slotsJogadores[i];

        if (
            vinculo.id_slot_campeonato === idSlot &&
            !integrantesSelecionados.includes(vinculo.id_jogador)
        ) {

            slotsJogadores.splice(i, 1);

        }

    }

    // Cadastra os novos vínculos e preserva os existentes
    for (var i = 0; i < integrantesSelecionados.length; i++) {

        var idJogador = integrantesSelecionados[i];

        var vinculoExistente = false;

        for (var j = 0; j < slotsJogadores.length; j++) {

            if (
                slotsJogadores[j].id_slot_campeonato === idSlot &&
                slotsJogadores[j].id_jogador === idJogador
            ) {

                vinculoExistente = true;

                break;

            }

        }

        if (vinculoExistente === false) {

            var novoVinculo = {

                id_slot_jogador: proximoIdSlotJogador,
                id_slot_campeonato: idSlot,
                id_campeonato: idCampeonato,
                id_jogador: idJogador

            };

            slotsJogadores.push(novoVinculo);

            proximoIdSlotJogador++;

        }

    }

    limparFormularioSlot();

    listarSlots();

    atualizarDependenciasSlots();

    exibirMensagemPainel(
        "mensagem_slot",
        mensagemSucesso,
        "sucesso"
    );

}


// Lista os slots do campeonato selecionado
function listarSlots() {

    var tbody = document.getElementById("tbody_slots");

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    tbody.innerHTML = "";

    if (idCampeonato === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="3" class="mensagem-tabela-painel">
                    Selecione um campeonato.
                </td>
            </tr>
        `;

        return;

    }

    var slotsEncontrados = [];

    for (var i = 0; i < slotsCampeonato.length; i++) {

        if (
            slotsCampeonato[i].id_campeonato === idCampeonato
        ) {

            slotsEncontrados.push(slotsCampeonato[i]);

        }

    }

    if (slotsEncontrados.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="3" class="mensagem-tabela-painel">
                    Nenhum slot cadastrado neste campeonato.
                </td>
            </tr>
        `;

        return;

    }

    // Ordena pelo número do slot
    slotsEncontrados.sort(function (a, b) {

        return a.numero_slot - b.numero_slot;

    });

    for (var i = 0; i < slotsEncontrados.length; i++) {

        var slot = slotsEncontrados[i];

        var integrantes = obterIntegrantesSlot(
            slot.id_slot_campeonato
        );

        var listaIntegrantes = `
            <ul class="lista-integrantes-slot">
        `;

        for (var j = 0; j < integrantes.length; j++) {

            var jogador = obterJogador(
                integrantes[j].id_jogador
            );

            if (jogador !== null) {

                listaIntegrantes += `
                    <li class="integrante-slot">

                        <img
                            src="${escaparHTML(obterFotoJogador(jogador.foto))}"
                            alt="Foto de ${escaparHTML(jogador.nickname)}">

                        <span>
                            ${escaparHTML(jogador.nickname)}
                        </span>

                    </li>
                `;

            }

        }

        listaIntegrantes += `</ul>`;

        tbody.innerHTML += `
            <tr>

                <td>
                    <span class="numero-slot-tabela">
                        ${slot.numero_slot}
                    </span>
                </td>

                <td>
                    ${listaIntegrantes}
                </td>

                <td>
                    <div class="acoes-tabela-painel">

                        <button
                            type="button"
                            class="botao-editar-painel"
                            title="Editar slot"
                            aria-label="Editar slot"
                            onclick="editarSlot(${slot.id_slot_campeonato})">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            type="button"
                            class="botao-excluir-painel"
                            title="Excluir slot"
                            aria-label="Excluir slot"
                            onclick="excluirSlot(${slot.id_slot_campeonato})">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>
                </td>

            </tr>
        `;

    }

}


// Carrega os dados do slot para edição
function editarSlot(idSlot) {

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    var slotEncontrado = null;

    for (var i = 0; i < slotsCampeonato.length; i++) {

        if (
            slotsCampeonato[i].id_slot_campeonato === idSlot &&
            slotsCampeonato[i].id_campeonato === idCampeonato
        ) {

            slotEncontrado = slotsCampeonato[i];

            break;

        }

    }

    if (slotEncontrado === null) {

        exibirMensagemPainel(
            "mensagem_slot",
            "Slot não encontrado.",
            "erro"
        );

        return;

    }

    limparFormularioSlot();

    document.getElementById("id_slot_input").value =
        slotEncontrado.id_slot_campeonato;

    document.getElementById("numero_slot_input").value =
        slotEncontrado.numero_slot;

    document.getElementById("titulo_formulario_slot")
        .textContent = "EDITAR SLOT";

    document.getElementById("texto_botao_slot")
        .textContent = "SALVAR ALTERAÇÕES";

    document.getElementById("btn_cancelar_edicao_slot")
        .hidden = false;

    gerarCamposIntegrantes(idSlot);

    document.getElementById("titulo_formulario_slot")
        .scrollIntoView({ behavior: "smooth" });

}


// Exclui um slot e seus vínculos
function excluirSlot(idSlot) {

    ocultarMensagemPainel("mensagem_slot");

    var idCampeonato = Number(
        document.getElementById("campeonato_slots_select").value
    );

    var indiceSlot = -1;

    for (var i = 0; i < slotsCampeonato.length; i++) {

        if (
            slotsCampeonato[i].id_slot_campeonato === idSlot &&
            slotsCampeonato[i].id_campeonato === idCampeonato
        ) {

            indiceSlot = i;

            break;

        }

    }

    if (indiceSlot === -1) {

        exibirMensagemPainel(
            "mensagem_slot",
            "Slot não encontrado.",
            "erro"
        );

        return;

    }

    if (slotPossuiResultados(idSlot)) {

        exibirMensagemPainel(
            "mensagem_slot",
            "Não é possível excluir um slot que possui resultados registrados.",
            "erro"
        );

        return;

    }

    var slot = slotsCampeonato[indiceSlot];

    var campeonato = obterCampeonato(
        slot.id_campeonato
    );

    var mensagemConfirmacao =
        "Deseja excluir o slot " +
        slot.numero_slot +
        " e seus vínculos com os jogadores?";

    if (
        campeonato !== null &&
        campeonato.publicado === true
    ) {

        mensagemConfirmacao =
            "Este campeonato já está publicado. " +
            mensagemConfirmacao;

    }

    var confirmacao = confirm(mensagemConfirmacao);

    if (confirmacao === false) {

        return;

    }

    // Remove os vínculos, não os jogadores
    for (var i = slotsJogadores.length - 1; i >= 0; i--) {

        if (
            slotsJogadores[i].id_slot_campeonato === idSlot
        ) {

            slotsJogadores.splice(i, 1);

        }

    }

    slotsCampeonato.splice(indiceSlot, 1);

    limparFormularioSlot();

    listarSlots();

    atualizarDependenciasSlots();

    exibirMensagemPainel(
        "mensagem_slot",
        "Slot excluído com sucesso!",
        "sucesso"
    );

}


// Atualiza os módulos dependentes dos slots
function atualizarDependenciasSlots() {

    if (typeof carregarResultadosPartida === "function") {

        carregarResultadosPartida();

    }

    if (typeof carregarPublicacao === "function") {

        carregarPublicacao();

    }

}


/* ==================================================
   08. GERENCIAMENTO DE PARTIDAS
   ================================================== */

var mapasPermitidos = [
    "Erangel",
    "Sanhok",
    "Vikendi",
    "Nusa",
    "Rondo",
    "Karakin",
    "Miramar",
    "Livik"
];


// Retorna uma partida pelo identificador
function obterPartida(idPartida) {

    for (var i = 0; i < partidas.length; i++) {

        if (partidas[i].id_partida === idPartida) {

            return partidas[i];

        }

    }

    return null;

}


// Verifica se uma partida possui resultados
function partidaPossuiResultados(idPartida) {

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        if (resultadosSlotPartida[i].id_partida === idPartida) {

            return true;

        }

    }

    return false;

}


// Carrega as partidas do campeonato selecionado
function carregarPartidasCampeonato() {

    limparFormularioPartida();

    listarPartidas();

    atualizarSeletorPartidas();

}


// Limpa e restaura o formulário
function limparFormularioPartida() {

    ocultarMensagemPainel("mensagem_partida");

    document.getElementById("id_partida_input").value = "";

    document.getElementById("numero_partida_input").value = "";

    document.getElementById("mapa_partida_input").value = "";

    document.getElementById("data_hora_partida_input").value = "";

    document.getElementById("pa_dobrado_input").checked = false;

    document.getElementById("titulo_formulario_partida")
        .textContent = "CADASTRAR PARTIDA";

    document.getElementById("texto_botao_partida")
        .textContent = "SALVAR PARTIDA";

    document.getElementById("btn_cancelar_edicao_partida")
        .hidden = true;

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        document.getElementById("modalidade_partidas")
            .textContent = "--";

        document.getElementById("btn_salvar_partida")
            .disabled = true;

        return;

    }

    document.getElementById("modalidade_partidas")
        .textContent = formatarModalidade(campeonato.modalidade);

    document.getElementById("btn_salvar_partida")
        .disabled = false;

}


// Cadastra ou atualiza uma partida
function salvarPartida() {

    ocultarMensagemPainel("mensagem_partida");

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var idPartida = Number(
        document.getElementById("id_partida_input").value
    );

    var numeroInformado = document.getElementById(
        "numero_partida_input"
    ).value;

    var numeroPartida = Number(numeroInformado);

    var mapa = document.getElementById("mapa_partida_input").value;

    var dataHora = document.getElementById(
        "data_hora_partida_input"
    ).value;

    var paDobrado = document.getElementById(
        "pa_dobrado_input"
    ).checked;

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Selecione um campeonato.",
            "erro"
        );

        return;

    }

    // Valida o número da partida
    if (
        numeroInformado.trim() === "" ||
        !Number.isInteger(numeroPartida) ||
        numeroPartida < 1 ||
        numeroPartida > 2147483647
    ) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Informe um número inteiro de partida a partir de 1.",
            "erro"
        );

        return;

    }

    // Valida o mapa
    if (!mapasPermitidos.includes(mapa)) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Selecione um mapa válido.",
            "erro"
        );

        return;

    }

    // Valida a data e o horário
    if (
        dataHora === "" ||
        Number.isNaN(new Date(dataHora).getTime())
    ) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Informe a data e o horário da partida.",
            "erro"
        );

        return;

    }

    var dataPartida = dataHora.substring(0, 10);

    if (
        dataPartida < campeonato.data_inicio ||
        (
            campeonato.data_fim !== null &&
            dataPartida > campeonato.data_fim
        )
    ) {

        exibirMensagemPainel(
            "mensagem_partida",
            "A partida deve ocorrer dentro do período do campeonato.",
            "erro"
        );

        return;

    }

    // Verifica duplicidade do número da partida
    for (var i = 0; i < partidas.length; i++) {

        var partida = partidas[i];

        if (
            partida.id_campeonato === idCampeonato &&
            partida.numero_partida === numeroPartida &&
            partida.id_partida !== idPartida
        ) {

            exibirMensagemPainel(
                "mensagem_partida",
                "Este número de partida já está cadastrado.",
                "erro"
            );

            return;

        }

    }

    var partidaEncontrada = null;

    if (idPartida !== 0) {

        partidaEncontrada = obterPartida(idPartida);

        if (
            partidaEncontrada === null ||
            partidaEncontrada.id_campeonato !== idCampeonato
        ) {

            exibirMensagemPainel(
                "mensagem_partida",
                "Partida não encontrada.",
                "erro"
            );

            return;

        }

    }

    // Impede uma nova partida sem resultados em campeonato publicado
    if (campeonato.publicado === true && idPartida === 0) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Não é possível adicionar uma nova partida a um campeonato publicado.",
            "erro"
        );

        return;

    }

    // Confirma alterações que afetam resultados
    if (
        campeonato.publicado === true ||
        partidaPossuiResultados(idPartida)
    ) {

        var confirmacao = confirm(
            "Esta alteração poderá modificar a classificação geral. Deseja continuar?"
        );

        if (confirmacao === false) {

            return;

        }

    }

    var mensagemSucesso = "";

    if (idPartida === 0) {

        var novaPartida = {

            id_partida: proximoIdPartida,
            id_campeonato: idCampeonato,
            numero_partida: numeroPartida,
            mapa: mapa,
            data_hora: dataHora,
            pa_dobrado: paDobrado

        };

        partidas.push(novaPartida);

        proximoIdPartida++;

        mensagemSucesso = "Partida cadastrada com sucesso!";

    } else {

        partidaEncontrada.numero_partida = numeroPartida;

        partidaEncontrada.mapa = mapa;

        partidaEncontrada.data_hora = dataHora;

        partidaEncontrada.pa_dobrado = paDobrado;

        mensagemSucesso = "Partida atualizada com sucesso!";

    }

    limparFormularioPartida();

    listarPartidas();

    atualizarSeletorPartidas();

    atualizarDependenciasPartidas();

    exibirMensagemPainel(
        "mensagem_partida",
        mensagemSucesso,
        "sucesso"
    );

}


// Lista as partidas do campeonato selecionado
function listarPartidas() {

    var tbody = document.getElementById("tbody_partidas");

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    tbody.innerHTML = "";

    if (idCampeonato === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="mensagem-tabela-painel">
                    Selecione um campeonato.
                </td>
            </tr>
        `;

        return;

    }

    var partidasEncontradas = [];

    for (var i = 0; i < partidas.length; i++) {

        if (partidas[i].id_campeonato === idCampeonato) {

            partidasEncontradas.push(partidas[i]);

        }

    }

    if (partidasEncontradas.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="mensagem-tabela-painel">
                    Nenhuma partida cadastrada.
                </td>
            </tr>
        `;

        return;

    }

    partidasEncontradas.sort(function (a, b) {

        return a.numero_partida - b.numero_partida;

    });

    for (var i = 0; i < partidasEncontradas.length; i++) {

        var partida = partidasEncontradas[i];

        var textoPA = partida.pa_dobrado ? "Dobrado" : "Normal";

        var classePA = partida.pa_dobrado ? "dobrado" : "normal";

        var possuiResultados = partidaPossuiResultados(
            partida.id_partida
        );

        var textoResultado = possuiResultados
            ? "Registrados"
            : "Pendente";

        var classeResultado = possuiResultados
            ? "registrado"
            : "pendente";

        tbody.innerHTML += `
            <tr>

                <td>Queda ${partida.numero_partida}</td>

                <td>${escaparHTML(partida.mapa)}</td>

                <td>${formatarDataHora(partida.data_hora)}</td>

                <td>
                    <span class="status-painel ${classePA}">
                        ${textoPA}
                    </span>
                </td>

                <td>
                    <span class="status-painel ${classeResultado}">
                        ${textoResultado}
                    </span>
                </td>

                <td>
                    <div class="acoes-tabela-painel">

                        <button
                            type="button"
                            class="botao-editar-painel"
                            title="Editar partida"
                            aria-label="Editar partida"
                            onclick="editarPartida(${partida.id_partida})">

                            <i class="fa-solid fa-pen"></i>

                        </button>

                        <button
                            type="button"
                            class="botao-excluir-painel"
                            title="Excluir partida"
                            aria-label="Excluir partida"
                            onclick="excluirPartida(${partida.id_partida})">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>
                </td>

            </tr>
        `;

    }

}


// Carrega uma partida para edição
function editarPartida(idPartida) {

    var partida = obterPartida(idPartida);

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    if (
        partida === null ||
        partida.id_campeonato !== idCampeonato
    ) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Partida não encontrada.",
            "erro"
        );

        return;

    }

    limparFormularioPartida();

    document.getElementById("id_partida_input").value =
        partida.id_partida;

    document.getElementById("numero_partida_input").value =
        partida.numero_partida;

    document.getElementById("mapa_partida_input").value =
        partida.mapa;

    document.getElementById("data_hora_partida_input").value =
        partida.data_hora.replace(" ", "T").substring(0, 16);

    document.getElementById("pa_dobrado_input").checked =
        partida.pa_dobrado;

    document.getElementById("titulo_formulario_partida")
        .textContent = "EDITAR PARTIDA";

    document.getElementById("texto_botao_partida")
        .textContent = "SALVAR ALTERAÇÕES";

    document.getElementById("btn_cancelar_edicao_partida")
        .hidden = false;

    document.getElementById("titulo_formulario_partida")
        .scrollIntoView({ behavior: "smooth" });

}


// Remove os resultados e participações de uma partida
function removerResultadosPartida(idPartida) {

    for (var i = resultadosSlotPartida.length - 1; i >= 0; i--) {

        var resultado = resultadosSlotPartida[i];

        if (resultado.id_partida === idPartida) {

            // Remove primeiro as participações vinculadas
            for (
                var j = participacoesJogadores.length - 1;
                j >= 0;
                j--
            ) {

                if (
                    participacoesJogadores[j].id_resultado ===
                    resultado.id_resultado
                ) {

                    participacoesJogadores.splice(j, 1);

                }

            }

            // Depois remove o resultado do slot
            resultadosSlotPartida.splice(i, 1);

        }

    }

}


// Exclui uma partida e seus resultados
function excluirPartida(idPartida) {

    ocultarMensagemPainel("mensagem_partida");

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var indicePartida = -1;

    for (var i = 0; i < partidas.length; i++) {

        if (
            partidas[i].id_partida === idPartida &&
            partidas[i].id_campeonato === idCampeonato
        ) {

            indicePartida = i;

            break;

        }

    }

    if (indicePartida === -1) {

        exibirMensagemPainel(
            "mensagem_partida",
            "Partida não encontrada.",
            "erro"
        );

        return;

    }

    var partida = partidas[indicePartida];

    var campeonato = obterCampeonato(idCampeonato);

    // Preserva pelo menos uma partida com resultados publicados
    if (
        campeonato.publicado === true &&
        partidaPossuiResultados(idPartida)
    ) {

        var outrasPartidasComResultados = 0;

        for (var i = 0; i < partidas.length; i++) {

            if (
                partidas[i].id_campeonato === idCampeonato &&
                partidas[i].id_partida !== idPartida &&
                partidaPossuiResultados(partidas[i].id_partida)
            ) {

                outrasPartidasComResultados++;

            }

        }

        if (outrasPartidasComResultados === 0) {

            exibirMensagemPainel(
                "mensagem_partida",
                "Não é possível excluir a última partida com resultados de um campeonato publicado.",
                "erro"
            );

            return;

        }

    }

    var mensagemConfirmacao =
        "Deseja excluir a queda " +
        partida.numero_partida +
        "? Todos os resultados e participações desta partida serão excluídos.";

    if (campeonato.publicado === true) {

        mensagemConfirmacao =
            "Este campeonato já está publicado. " +
            mensagemConfirmacao;

    }

    if (confirm(mensagemConfirmacao) === false) {

        return;

    }

    removerResultadosPartida(idPartida);

    partidas.splice(indicePartida, 1);

    limparFormularioPartida();

    listarPartidas();

    atualizarSeletorPartidas();

    atualizarDependenciasPartidas();

    exibirMensagemPainel(
        "mensagem_partida",
        "Partida excluída com sucesso!",
        "sucesso"
    );

}


// Atualiza o seletor de partidas para lançamento de resultados
function atualizarSeletorPartidas() {

    var seletor = document.getElementById(
        "partida_resultados_select"
    );

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var valorAnterior = seletor.value;

    seletor.innerHTML = `
        <option value="">Selecione uma partida</option>
    `;

    var partidasEncontradas = [];

    for (var i = 0; i < partidas.length; i++) {

        if (partidas[i].id_campeonato === idCampeonato) {

            partidasEncontradas.push(partidas[i]);

        }

    }

    partidasEncontradas.sort(function (a, b) {

        return a.numero_partida - b.numero_partida;

    });

    for (var i = 0; i < partidasEncontradas.length; i++) {

        var partida = partidasEncontradas[i];

        var textoPA = partida.pa_dobrado
            ? "PA dobrado"
            : "PA normal";

        seletor.innerHTML += `
            <option value="${partida.id_partida}">
                Queda ${partida.numero_partida}
                - ${escaparHTML(partida.mapa)}
                - ${textoPA}
            </option>
        `;

    }

    seletor.value = valorAnterior;

    if (seletor.selectedIndex === -1) {

        seletor.value = "";

    }

    if (typeof carregarResultadosPartida === "function") {

        carregarResultadosPartida();

    }

}


// Atualiza os módulos dependentes das partidas
function atualizarDependenciasPartidas() {

    if (typeof carregarPublicacao === "function") {

        carregarPublicacao();

    }

}


/* ==================================================
   09. LANÇAMENTO DE RESULTADOS
   ================================================== */

// Retorna o resultado de um slot em uma partida
function obterResultadoSlot(idPartida, idSlot) {

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        var resultado = resultadosSlotPartida[i];

        if (
            resultado.id_partida === idPartida &&
            resultado.id_slot_campeonato === idSlot
        ) {

            return resultado;

        }

    }

    return null;

}


// Retorna a participação de um jogador
function obterParticipacaoJogador(idResultado, idSlotJogador) {

    for (var i = 0; i < participacoesJogadores.length; i++) {

        var participacao = participacoesJogadores[i];

        if (
            participacao.id_resultado === idResultado &&
            participacao.id_slot_jogador === idSlotJogador
        ) {

            return participacao;

        }

    }

    return null;

}


// Retorna os slots de um campeonato
function obterSlotsCampeonato(idCampeonato) {

    var slots = [];

    for (var i = 0; i < slotsCampeonato.length; i++) {

        if (
            slotsCampeonato[i].id_campeonato === idCampeonato
        ) {

            slots.push(slotsCampeonato[i]);

        }

    }

    slots.sort(function (a, b) {

        return a.numero_slot - b.numero_slot;

    });

    return slots;

}


// Verifica se as oito posições foram configuradas
function pontuacaoCampeonatoConfigurada(idCampeonato) {

    for (var i = 1; i <= 8; i++) {

        if (obterPontosPosicao(idCampeonato, i) === null) {

            return false;

        }

    }

    return true;

}


// Carrega a tabela de resultados da partida
function carregarResultadosPartida() {

    ocultarMensagemPainel("mensagem_resultados");

    var idPartida = Number(
        document.getElementById("partida_resultados_select").value
    );

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var tbody = document.getElementById(
        "tbody_resultados_partida"
    );

    var informacoes = document.getElementById(
        "informacoes_partida_resultados"
    );

    var botaoSalvar = document.getElementById(
        "btn_salvar_resultados"
    );

    tbody.innerHTML = "";

    informacoes.hidden = true;

    botaoSalvar.disabled = true;

    var partida = obterPartida(idPartida);

    if (
        partida === null ||
        partida.id_campeonato !== idCampeonato
    ) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="mensagem-tabela-painel">
                    Selecione uma partida.
                </td>
            </tr>
        `;

        return;

    }

    informacoes.hidden = false;

    informacoes.textContent =
        "Queda " + partida.numero_partida +
        " | " + partida.mapa +
        " | " + formatarDataHora(partida.data_hora) +
        " | " + (partida.pa_dobrado ? "PA DOBRADO" : "PA NORMAL");

    // Verifica a configuração de PP
    if (!pontuacaoCampeonatoConfigurada(idCampeonato)) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="mensagem-tabela-painel">
                    Configure a pontuação por posição do campeonato.
                </td>
            </tr>
        `;

        exibirMensagemPainel(
            "mensagem_resultados",
            "Salve a tabela de PP antes de lançar os resultados.",
            "aviso"
        );

        return;

    }

    var slots = obterSlotsCampeonato(idCampeonato);

    if (slots.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="mensagem-tabela-painel">
                    Nenhum slot cadastrado neste campeonato.
                </td>
            </tr>
        `;

        return;

    }

    var possuiResultados = partidaPossuiResultados(idPartida);

    // Gera uma linha para cada slot
    for (var i = 0; i < slots.length; i++) {

        var slot = slots[i];

        var idSlot = slot.id_slot_campeonato;

        var resultado = obterResultadoSlot(idPartida, idSlot);

        var integrantes = obterIntegrantesSlot(idSlot);

        var slotPresente =
            !possuiResultados || resultado !== null;

        var colocacao = resultado !== null
            ? resultado.colocacao
            : "";

        var listaJogadores = `
            <div class="lista-jogadores-partida">
        `;

        var listaAbates = `
            <div class="lista-abates-partida">
        `;

        // Gera os jogadores e seus campos de abates
        for (var j = 0; j < integrantes.length; j++) {

            var integrante = integrantes[j];

            var jogador = obterJogador(
                integrante.id_jogador
            );

            if (jogador === null) {

                continue;

            }

            var idVinculo = integrante.id_slot_jogador;

            var participacao = null;

            if (resultado !== null) {

                participacao = obterParticipacaoJogador(
                    resultado.id_resultado,
                    idVinculo
                );

            }

            var jogadorPresente =
                !possuiResultados || participacao !== null;

            var abates = participacao !== null
                ? participacao.quantidade_abates
                : 0;

            listaJogadores += `
                <div
                    class="jogador-partida"
                    id="linha_jogador_${idVinculo}">

                    <input
                        type="checkbox"
                        id="participou_jogador_${idVinculo}"
                        ${jogadorPresente ? "checked" : ""}
                        onchange="alternarParticipacaoJogador(${idSlot}, ${idVinculo})">

                    <label for="participou_jogador_${idVinculo}">
                        ${escaparHTML(jogador.nickname)}
                    </label>

                </div>
            `;

            listaAbates += `
                <input
                    type="number"
                    id="abates_jogador_${idVinculo}"
                    aria-label="Abates de ${escaparHTML(jogador.nickname)}"
                    min="0"
                    max="2147483647"
                    step="1"
                    value="${abates}"
                    oninput="calcularPontuacaoSlot(${idSlot})">
            `;

        }

        listaJogadores += `</div>`;

        listaAbates += `</div>`;

        tbody.innerHTML += `
            <tr id="linha_resultado_slot_${idSlot}">

                <td>
                    <span class="numero-slot-tabela">
                        ${slot.numero_slot}
                    </span>
                </td>

                <td>
                    <input
                        type="checkbox"
                        id="participou_slot_${idSlot}"
                        aria-label="Participação do slot ${slot.numero_slot}"
                        ${slotPresente ? "checked" : ""}
                        onchange="alternarParticipacaoSlot(${idSlot})">
                </td>

                <td>
                    <input
                        type="number"
                        id="colocacao_slot_${idSlot}"
                        aria-label="Colocação do slot ${slot.numero_slot}"
                        min="1"
                        max="${slots.length}"
                        step="1"
                        value="${colocacao}"
                        oninput="calcularPontuacaoSlot(${idSlot})">
                </td>

                <td>${listaJogadores}</td>

                <td>${listaAbates}</td>

                <td>
                    <span
                        class="pontuacao-calculada"
                        id="pa_slot_${idSlot}">
                        0
                    </span>
                </td>

                <td>
                    <span
                        class="pontuacao-calculada"
                        id="pp_slot_${idSlot}">
                        0
                    </span>
                </td>

                <td>
                    <span
                        class="pontuacao-total-partida"
                        id="pt_slot_${idSlot}">
                        0
                    </span>
                </td>

            </tr>
        `;

    }

    // Atualiza os campos após gerar toda a tabela
    for (var i = 0; i < slots.length; i++) {

        atualizarCamposParticipacaoSlot(
            slots[i].id_slot_campeonato
        );

    }

    botaoSalvar.disabled = false;

}


// Atualiza os campos de participação de um slot
function atualizarCamposParticipacaoSlot(idSlot) {

    var participou = document.getElementById(
        "participou_slot_" + idSlot
    ).checked;

    var linha = document.getElementById(
        "linha_resultado_slot_" + idSlot
    );

    var campoColocacao = document.getElementById(
        "colocacao_slot_" + idSlot
    );

    campoColocacao.disabled = !participou;

    linha.classList.toggle("slot-ausente", !participou);

    var integrantes = obterIntegrantesSlot(idSlot);

    for (var i = 0; i < integrantes.length; i++) {

        var idVinculo = integrantes[i].id_slot_jogador;

        var checkboxJogador = document.getElementById(
            "participou_jogador_" + idVinculo
        );

        var campoAbates = document.getElementById(
            "abates_jogador_" + idVinculo
        );

        var linhaJogador = document.getElementById(
            "linha_jogador_" + idVinculo
        );

        checkboxJogador.disabled = !participou;

        campoAbates.disabled =
            !participou || !checkboxJogador.checked;

        linhaJogador.classList.toggle(
            "jogador-ausente",
            !participou || !checkboxJogador.checked
        );

    }

    calcularPontuacaoSlot(idSlot);

}


// Controla a participação do slot
function alternarParticipacaoSlot(idSlot) {

    atualizarCamposParticipacaoSlot(idSlot);

}


// Controla a participação individual
function alternarParticipacaoJogador(idSlot, idVinculo) {

    atualizarCamposParticipacaoSlot(idSlot);

}


// Calcula PA, PP e PT em tempo real
function calcularPontuacaoSlot(idSlot) {

    var idPartida = Number(
        document.getElementById("partida_resultados_select").value
    );

    var partida = obterPartida(idPartida);

    if (partida === null) {

        return;

    }

    var participou = document.getElementById(
        "participou_slot_" + idSlot
    ).checked;

    var elementoPA = document.getElementById(
        "pa_slot_" + idSlot
    );

    var elementoPP = document.getElementById(
        "pp_slot_" + idSlot
    );

    var elementoPT = document.getElementById(
        "pt_slot_" + idSlot
    );

    if (!participou) {

        elementoPA.textContent = "--";
        elementoPP.textContent = "--";
        elementoPT.textContent = "--";

        return;

    }

    var integrantes = obterIntegrantesSlot(idSlot);

    var totalAbates = 0;

    var totalPresentes = 0;

    for (var i = 0; i < integrantes.length; i++) {

        var idVinculo = integrantes[i].id_slot_jogador;

        var jogadorPresente = document.getElementById(
            "participou_jogador_" + idVinculo
        ).checked;

        if (jogadorPresente) {

            totalPresentes++;

            var valor = document.getElementById(
                "abates_jogador_" + idVinculo
            ).value;

            var abates = Number(valor);

            if (
                valor === "" ||
                !Number.isInteger(abates) ||
                abates < 0 ||
                abates > 2147483647
            ) {

                elementoPA.textContent = "--";
                elementoPP.textContent = "--";
                elementoPT.textContent = "--";

                return;

            }

            totalAbates += abates;

        }

    }

    if (totalPresentes === 0) {

        elementoPA.textContent = "--";
        elementoPP.textContent = "--";
        elementoPT.textContent = "--";

        return;

    }

    var multiplicador = partida.pa_dobrado ? 2 : 1;

    var pa = totalAbates * multiplicador;

    var colocacao = Number(
        document.getElementById("colocacao_slot_" + idSlot).value
    );

    var limiteColocacao = obterSlotsCampeonato(
        partida.id_campeonato
    ).length;

    elementoPA.textContent = pa;

    if (
        !Number.isInteger(colocacao) ||
        colocacao < 1 ||
        colocacao > limiteColocacao
    ) {

        elementoPP.textContent = "--";
        elementoPT.textContent = "--";

        return;

    }

    var pp = obterPontosPosicao(
        partida.id_campeonato,
        colocacao
    );

    if (pp === null) {

        elementoPP.textContent = "--";
        elementoPT.textContent = "--";

        return;

    }

    elementoPP.textContent = pp;

    elementoPT.textContent = pa + pp;

}


// Valida e salva os resultados completos da partida
function salvarResultadosPartida() {

    ocultarMensagemPainel("mensagem_resultados");

    var idPartida = Number(
        document.getElementById("partida_resultados_select").value
    );

    var idCampeonato = Number(
        document.getElementById("campeonato_partidas_select").value
    );

    var partida = obterPartida(idPartida);

    var campeonato = obterCampeonato(idCampeonato);

    if (
        partida === null ||
        campeonato === null ||
        partida.id_campeonato !== idCampeonato
    ) {

        exibirMensagemPainel(
            "mensagem_resultados",
            "Selecione uma partida válida.",
            "erro"
        );

        return;

    }

    if (!pontuacaoCampeonatoConfigurada(idCampeonato)) {

        exibirMensagemPainel(
            "mensagem_resultados",
            "Configure a pontuação por posição.",
            "erro"
        );

        return;

    }

    var slots = obterSlotsCampeonato(idCampeonato);

    var colocacoesUtilizadas = [];

    var novosResultados = [];

    // Valida todos os registros antes de modificar os vetores
    for (var i = 0; i < slots.length; i++) {

        var slot = slots[i];

        var idSlot = slot.id_slot_campeonato;

        var participou = document.getElementById(
            "participou_slot_" + idSlot
        ).checked;

        // Slots ausentes não possuem resultados
        if (!participou) {

            continue;

        }

        var valorColocacao = document.getElementById(
            "colocacao_slot_" + idSlot
        ).value;

        var colocacao = Number(valorColocacao);

        if (
            valorColocacao === "" ||
            !Number.isInteger(colocacao) ||
            colocacao < 1 ||
            colocacao > slots.length
        ) {

            exibirMensagemPainel(
                "mensagem_resultados",
                "Informe uma colocação válida para o slot " +
                slot.numero_slot + ".",
                "erro"
            );

            return;

        }

        // Impede colocações repetidas
        if (colocacoesUtilizadas.includes(colocacao)) {

            exibirMensagemPainel(
                "mensagem_resultados",
                "A colocação " + colocacao +
                " foi atribuída a mais de um slot.",
                "erro"
            );

            return;

        }

        colocacoesUtilizadas.push(colocacao);

        var integrantes = obterIntegrantesSlot(idSlot);

        var novasParticipacoes = [];

        // Valida a participação de cada integrante
        for (var j = 0; j < integrantes.length; j++) {

            var integrante = integrantes[j];

            var idVinculo = integrante.id_slot_jogador;

            var jogadorPresente = document.getElementById(
                "participou_jogador_" + idVinculo
            ).checked;

            // Jogadores ausentes não possuem participação
            if (!jogadorPresente) {

                continue;

            }

            var valorAbates = document.getElementById(
                "abates_jogador_" + idVinculo
            ).value;

            var abates = Number(valorAbates);

            if (
                valorAbates === "" ||
                !Number.isInteger(abates) ||
                abates < 0 ||
                abates > 2147483647
            ) {

                var jogador = obterJogador(
                    integrante.id_jogador
                );

                exibirMensagemPainel(
                    "mensagem_resultados",
                    "Informe uma quantidade válida de abates para " +
                    jogador.nickname + ".",
                    "erro"
                );

                return;

            }

            novasParticipacoes.push({

                id_slot_jogador: idVinculo,
                quantidade_abates: abates

            });

        }

        // Um slot presente deve ter pelo menos um jogador
        if (novasParticipacoes.length === 0) {

            exibirMensagemPainel(
                "mensagem_resultados",
                "O slot " + slot.numero_slot +
                " deve possuir pelo menos um jogador participante.",
                "erro"
            );

            return;

        }

        novosResultados.push({

            id_slot_campeonato: idSlot,
            colocacao: colocacao,
            participacoes: novasParticipacoes

        });

    }

    // Exige pelo menos um slot participante
    if (novosResultados.length === 0) {

        exibirMensagemPainel(
            "mensagem_resultados",
            "Registre pelo menos um slot participante.",
            "erro"
        );

        return;

    }

    // Garante colocações consecutivas, sem posições vazias
    for (var i = 1; i <= novosResultados.length; i++) {

        if (!colocacoesUtilizadas.includes(i)) {

            exibirMensagemPainel(
                "mensagem_resultados",
                "As colocações devem ser consecutivas, de 1 até " +
                novosResultados.length + ".",
                "erro"
            );

            return;

        }

    }

    var editando = partidaPossuiResultados(idPartida);

    // Confirma a substituição dos resultados existentes
    if (editando || campeonato.publicado === true) {

        var mensagemConfirmacao =
            "Os resultados anteriores serão atualizados. Deseja continuar?";

        if (campeonato.publicado === true) {

            mensagemConfirmacao =
                "Este campeonato já está publicado. A alteração poderá modificar a classificação geral. Deseja continuar?";

        }

        if (confirm(mensagemConfirmacao) === false) {

            return;

        }

    }

    // Remove os registros anteriores somente após validar tudo
    removerResultadosPartida(idPartida);

    // Registra os novos resultados
    for (var i = 0; i < novosResultados.length; i++) {

        var resultado = novosResultados[i];

        var idResultado = proximoIdResultado;

        resultadosSlotPartida.push({

            id_resultado: idResultado,
            id_partida: idPartida,
            id_slot_campeonato: resultado.id_slot_campeonato,
            id_campeonato: idCampeonato,
            colocacao: resultado.colocacao

        });

        proximoIdResultado++;

        // Registra os jogadores que realmente participaram
        for (var j = 0; j < resultado.participacoes.length; j++) {

            var participacao = resultado.participacoes[j];

            participacoesJogadores.push({

                id_participacao: proximoIdParticipacao,
                id_resultado: idResultado,
                id_slot_campeonato: resultado.id_slot_campeonato,
                id_slot_jogador: participacao.id_slot_jogador,
                quantidade_abates: participacao.quantidade_abates

            });

            proximoIdParticipacao++;

        }

    }

    listarPartidas();

    carregarResultadosPartida();

    atualizarDependenciasPartidas();

    var mensagemSucesso = editando
        ? "Resultados atualizados com sucesso!"
        : "Resultados registrados com sucesso!";

    exibirMensagemPainel(
        "mensagem_resultados",
        mensagemSucesso,
        "sucesso"
    );

}


/* ==================================================
   10. MOTOR DE CÁLCULO DA DASHBOARD
   ================================================== */

// Retorna a última partida do campeonato
function obterUltimaPartida(idCampeonato) {

    var ultimaPartida = null;

    for (var i = 0; i < partidas.length; i++) {

        var partida = partidas[i];

        if (partida.id_campeonato === idCampeonato) {

            if (
                ultimaPartida === null ||
                partida.numero_partida > ultimaPartida.numero_partida
            ) {

                ultimaPartida = partida;

            }

        }

    }

    return ultimaPartida;

}


// Retorna as participações vinculadas a um resultado
function obterParticipacoesResultado(idResultado) {

    var participacoes = [];

    for (var i = 0; i < participacoesJogadores.length; i++) {

        if (
            participacoesJogadores[i].id_resultado === idResultado
        ) {

            participacoes.push(participacoesJogadores[i]);

        }

    }

    return participacoes;

}


// Retorna um vínculo entre jogador e slot
function obterVinculoJogador(idSlotJogador) {

    for (var i = 0; i < slotsJogadores.length; i++) {

        if (
            slotsJogadores[i].id_slot_jogador === idSlotJogador
        ) {

            return slotsJogadores[i];

        }

    }

    return null;

}


// Calcula os abates reais de um resultado
function calcularAbatesResultado(idResultado) {

    var participacoes = obterParticipacoesResultado(
        idResultado
    );

    var totalAbates = 0;

    for (var i = 0; i < participacoes.length; i++) {

        totalAbates += participacoes[i].quantidade_abates;

    }

    return totalAbates;

}


// Retorna os jogadores que efetivamente participaram
// de pelo menos uma partida pelo slot
function obterJogadoresParticipantesSlot(idSlot) {

    var participantes = [];

    var idsParticipantes = [];

    for (var i = 0; i < participacoesJogadores.length; i++) {

        var participacao = participacoesJogadores[i];

        if (participacao.id_slot_campeonato !== idSlot) {

            continue;

        }

        var vinculo = obterVinculoJogador(
            participacao.id_slot_jogador
        );

        if (vinculo === null) {

            continue;

        }

        var jogador = obterJogador(vinculo.id_jogador);

        if (
            jogador !== null &&
            !idsParticipantes.includes(jogador.id_jogador)
        ) {

            idsParticipantes.push(jogador.id_jogador);

            participantes.push({

                id_jogador: jogador.id_jogador,
                nickname: jogador.nickname,
                foto: obterFotoJogador(jogador.foto)

            });

        }

    }

    participantes.sort(function (a, b) {

        return a.nickname.localeCompare(b.nickname, "pt-BR");

    });

    return participantes;

}


// Consolida os resultados de um slot no campeonato
function calcularDesempenhoSlot(idSlot, idCampeonato) {

    var ultimaPartida = obterUltimaPartida(idCampeonato);

    var desempenho = {

        id_slot_campeonato: idSlot,
        jogadores: [],
        partidas_disputadas: 0,
        wwcd: 0,
        abates_reais: 0,
        pa: 0,
        pp: 0,
        pt: 0,
        ultima_colocacao: null,
        posicao: 0

    };

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        var resultado = resultadosSlotPartida[i];

        if (
            resultado.id_slot_campeonato !== idSlot ||
            resultado.id_campeonato !== idCampeonato
        ) {

            continue;

        }

        var partida = obterPartida(resultado.id_partida);

        if (partida === null) {

            continue;

        }

        var abates = calcularAbatesResultado(
            resultado.id_resultado
        );

        var multiplicador = partida.pa_dobrado ? 2 : 1;

        var pontosPosicao = obterPontosPosicao(
            idCampeonato,
            resultado.colocacao
        );

        // Não calcula classificação com PP indefinido
        if (pontosPosicao === null) {

            return null;

        }

        desempenho.partidas_disputadas++;

        desempenho.abates_reais += abates;

        desempenho.pa += abates * multiplicador;

        desempenho.pp += pontosPosicao;

        // Contabiliza as vitórias do slot
        if (resultado.colocacao === 1) {

            desempenho.wwcd++;

        }

        // Considera exclusivamente a última partida do campeonato
        if (
            ultimaPartida !== null &&
            resultado.id_partida === ultimaPartida.id_partida
        ) {

            desempenho.ultima_colocacao = resultado.colocacao;

        }

    }

    desempenho.pt = desempenho.pa + desempenho.pp;

    desempenho.jogadores = obterJogadoresParticipantesSlot(
        idSlot
    );

    return desempenho;

}


// Aplica os critérios de classificação e desempate
function compararClassificacao(a, b) {

    // Critério principal: maior PT
    if (a.pt !== b.pt) {

        return b.pt - a.pt;

    }

    // Primeiro desempate: maior WWCD
    if (a.wwcd !== b.wwcd) {

        return b.wwcd - a.wwcd;

    }

    // Segundo desempate: maior quantidade de abates reais
    if (a.abates_reais !== b.abates_reais) {

        return b.abates_reais - a.abates_reais;

    }

    // Terceiro desempate: última partida do campeonato
    // Equipes ausentes ficam atrás das equipes presentes

    if (
        a.ultima_colocacao === null &&
        b.ultima_colocacao !== null
    ) {

        return 1;

    }

    if (
        a.ultima_colocacao !== null &&
        b.ultima_colocacao === null
    ) {

        return -1;

    }

    if (
        a.ultima_colocacao !== null &&
        b.ultima_colocacao !== null &&
        a.ultima_colocacao !== b.ultima_colocacao
    ) {

        return a.ultima_colocacao - b.ultima_colocacao;

    }

    // Empate absoluto
    return 0;

}


// Atribui posições utilizando classificação densa
function atribuirPosicoesClassificacao(classificacao) {

    var posicaoAtual = 1;

    for (var i = 0; i < classificacao.length; i++) {

        if (i > 0) {

            var comparacao = compararClassificacao(
                classificacao[i - 1],
                classificacao[i]
            );

            if (comparacao !== 0) {

                posicaoAtual++;

            }

        }

        classificacao[i].posicao = posicaoAtual;

    }

    return classificacao;

}


// Calcula a classificação geral do campeonato
function calcularClassificacaoGeral(idCampeonato) {

    var classificacao = [];

    var slots = obterSlotsCampeonato(idCampeonato);

    for (var i = 0; i < slots.length; i++) {

        var desempenho = calcularDesempenhoSlot(
            slots[i].id_slot_campeonato,
            idCampeonato
        );

        if (desempenho === null) {

            return [];

        }

        // Exclui slots que nunca participaram
        if (desempenho.partidas_disputadas > 0) {

            classificacao.push(desempenho);

        }

    }

    classificacao.sort(compararClassificacao);

    atribuirPosicoesClassificacao(classificacao);

    return classificacao;

}


// Identifica os campeões do campeonato
function obterCampeoes(classificacao) {

    var campeoes = [];

    for (var i = 0; i < classificacao.length; i++) {

        if (classificacao[i].posicao === 1) {

            campeoes.push({

                id_slot_campeonato:
                    classificacao[i].id_slot_campeonato,

                jogadores:
                    classificacao[i].jogadores,

                pt:
                    classificacao[i].pt

            });

        }

    }

    return campeoes;

}


// Consolida o desempenho individual para identificar MVPs
function calcularMVPs(idCampeonato, classificacao) {

    var desempenhoJogadores = [];

    // Percorre os resultados do campeonato
    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        var resultado = resultadosSlotPartida[i];

        if (resultado.id_campeonato !== idCampeonato) {

            continue;

        }

        var participacoes = obterParticipacoesResultado(
            resultado.id_resultado
        );

        for (var j = 0; j < participacoes.length; j++) {

            var participacao = participacoes[j];

            var vinculo = obterVinculoJogador(
                participacao.id_slot_jogador
            );

            if (vinculo === null) {

                continue;

            }

            var jogador = obterJogador(vinculo.id_jogador);

            if (jogador === null) {

                continue;

            }

            var indiceJogador = -1;

            // Verifica se o jogador já está no vetor
            for (var k = 0; k < desempenhoJogadores.length; k++) {

                if (
                    desempenhoJogadores[k].id_jogador ===
                    jogador.id_jogador
                ) {

                    indiceJogador = k;

                    break;

                }

            }

            if (indiceJogador === -1) {

                var novoDesempenho = {

                    id_jogador: jogador.id_jogador,

                    id_slot_campeonato:
                        vinculo.id_slot_campeonato,

                    nickname: jogador.nickname,

                    foto: obterFotoJogador(jogador.foto),

                    abates_reais: participacao.quantidade_abates,

                    pp_slot: 0

                };

                desempenhoJogadores.push(novoDesempenho);

            } else {

                desempenhoJogadores[indiceJogador].abates_reais +=
                    participacao.quantidade_abates;

            }

        }

    }

    // Obtém o PP acumulado pelo slot de cada jogador
    for (var i = 0; i < desempenhoJogadores.length; i++) {

        var desempenho = desempenhoJogadores[i];

        for (var j = 0; j < classificacao.length; j++) {

            if (
                classificacao[j].id_slot_campeonato ===
                desempenho.id_slot_campeonato
            ) {

                desempenho.pp_slot = classificacao[j].pp;

                break;

            }

        }

    }

    // Ordena pelos critérios de MVP
    desempenhoJogadores.sort(function (a, b) {

        if (a.abates_reais !== b.abates_reais) {

            return b.abates_reais - a.abates_reais;

        }

        if (a.pp_slot !== b.pp_slot) {

            return b.pp_slot - a.pp_slot;

        }

        return 0;

    });

    var mvps = [];

    if (desempenhoJogadores.length === 0) {

        return mvps;

    }

    var maiorQuantidadeAbates =
        desempenhoJogadores[0].abates_reais;

    var maiorPP =
        desempenhoJogadores[0].pp_slot;

    // Identifica MVP e possíveis co-MVPs
    for (var i = 0; i < desempenhoJogadores.length; i++) {

        var desempenho = desempenhoJogadores[i];

        if (
            desempenho.abates_reais === maiorQuantidadeAbates &&
            desempenho.pp_slot === maiorPP
        ) {

            mvps.push({

                id_jogador: desempenho.id_jogador,

                nickname: desempenho.nickname,

                foto: desempenho.foto,

                abates_reais: desempenho.abates_reais

            });

        }

    }

    return mvps;

}


// Conta os jogadores distintos que participaram do campeonato
function contarParticipantes(idCampeonato) {

    var idsParticipantes = [];

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        var resultado = resultadosSlotPartida[i];

        if (resultado.id_campeonato !== idCampeonato) {

            continue;

        }

        var participacoes = obterParticipacoesResultado(
            resultado.id_resultado
        );

        for (var j = 0; j < participacoes.length; j++) {

            var vinculo = obterVinculoJogador(
                participacoes[j].id_slot_jogador
            );

            if (
                vinculo !== null &&
                !idsParticipantes.includes(vinculo.id_jogador)
            ) {

                idsParticipantes.push(vinculo.id_jogador);

            }

        }

    }

    return idsParticipantes.length;

}


// Reúne todos os dados necessários para a Dashboard
function obterDadosDashboard(idCampeonato) {

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        return null;

    }

    if (!pontuacaoCampeonatoConfigurada(idCampeonato)) {

        return null;

    }

    var classificacao = calcularClassificacaoGeral(
        idCampeonato
    );

    var campeoes = obterCampeoes(classificacao);

    var mvps = calcularMVPs(
        idCampeonato,
        classificacao
    );

    var participantes = contarParticipantes(idCampeonato);

    var dadosDashboard = {

        campeonato: {

            id_campeonato: campeonato.id_campeonato,
            nome: campeonato.nome,
            modalidade: campeonato.modalidade,
            data_inicio: campeonato.data_inicio,
            data_fim: campeonato.data_fim,
            publicado: campeonato.publicado

        },

        campeoes: campeoes,

        mvps: mvps,

        participantes: participantes,

        classificacao: classificacao

    };

    return dadosDashboard;

}


/* ==================================================
   11. PRÉVIA E PUBLICAÇÃO DO CAMPEONATO
   ================================================== */

var dadosPreviaDashboard = null;

var indiceCampeaoPrevia = 0;

var indiceMVPPrevia = 0;


// Retorna a data atual no formato YYYY-MM-DD
function obterDataAtualPainel() {

    var hoje = new Date();

    var ano = hoje.getFullYear();

    var mes = String(hoje.getMonth() + 1).padStart(2, "0");

    var dia = String(hoje.getDate()).padStart(2, "0");

    return ano + "-" + mes + "-" + dia;

}


// Verifica se as formações dos slots são válidas
function verificarFormacoesCampeonato(idCampeonato) {

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        return false;

    }

    var slots = obterSlotsCampeonato(idCampeonato);

    var limite = obterLimiteIntegrantes(
        campeonato.modalidade
    );

    if (slots.length === 0) {

        return false;

    }

    var jogadoresVinculados = [];

    for (var i = 0; i < slots.length; i++) {

        var integrantes = obterIntegrantesSlot(
            slots[i].id_slot_campeonato
        );

        if (
            integrantes.length < 1 ||
            integrantes.length > limite
        ) {

            return false;

        }

        for (var j = 0; j < integrantes.length; j++) {

            var idJogador = integrantes[j].id_jogador;

            if (
                obterJogador(idJogador) === null ||
                jogadoresVinculados.includes(idJogador)
            ) {

                return false;

            }

            jogadoresVinculados.push(idJogador);

        }

    }

    return true;

}


// Verifica a validade dos resultados de uma partida
function verificarResultadosPartida(idPartida) {

    var partida = obterPartida(idPartida);

    if (partida === null) {

        return false;

    }

    var resultados = [];

    var colocacoes = [];

    var slotsUtilizados = [];

    for (var i = 0; i < resultadosSlotPartida.length; i++) {

        var resultado = resultadosSlotPartida[i];

        if (resultado.id_partida === idPartida) {

            resultados.push(resultado);

        }

    }

    if (resultados.length === 0) {

        return false;

    }

    var slotsCampeonatoAtual = obterSlotsCampeonato(
        partida.id_campeonato
    );

    for (var i = 0; i < resultados.length; i++) {

        var resultado = resultados[i];

        var slotValido = false;

        for (var j = 0; j < slotsCampeonatoAtual.length; j++) {

            if (
                slotsCampeonatoAtual[j].id_slot_campeonato ===
                resultado.id_slot_campeonato
            ) {

                slotValido = true;

                break;

            }

        }

        if (
            !slotValido ||
            resultado.id_campeonato !== partida.id_campeonato ||
            slotsUtilizados.includes(resultado.id_slot_campeonato)
        ) {

            return false;

        }

        slotsUtilizados.push(
            resultado.id_slot_campeonato
        );

        if (
            !Number.isInteger(resultado.colocacao) ||
            resultado.colocacao < 1 ||
            resultado.colocacao > resultados.length ||
            colocacoes.includes(resultado.colocacao)
        ) {

            return false;

        }

        colocacoes.push(resultado.colocacao);

        var pp = obterPontosPosicao(
            partida.id_campeonato,
            resultado.colocacao
        );

        if (pp === null) {

            return false;

        }

        var participacoes = obterParticipacoesResultado(
            resultado.id_resultado
        );

        if (participacoes.length === 0) {

            return false;

        }

        var vinculosUtilizados = [];

        for (var j = 0; j < participacoes.length; j++) {

            var participacao = participacoes[j];

            var vinculo = obterVinculoJogador(
                participacao.id_slot_jogador
            );

            if (
                vinculo === null ||
                vinculo.id_slot_campeonato !==
                    resultado.id_slot_campeonato ||
                vinculo.id_campeonato !== partida.id_campeonato ||
                participacao.id_slot_campeonato !==
                    resultado.id_slot_campeonato ||
                obterJogador(vinculo.id_jogador) === null ||
                vinculosUtilizados.includes(
                    participacao.id_slot_jogador
                )
            ) {

                return false;

            }

            if (
                !Number.isInteger(
                    participacao.quantidade_abates
                ) ||
                participacao.quantidade_abates < 0 ||
                participacao.quantidade_abates > 2147483647
            ) {

                return false;

            }

            vinculosUtilizados.push(
                participacao.id_slot_jogador
            );

        }

    }

    return true;

}


// Verifica todas as condições necessárias para publicação
function verificarPendenciasPublicacao(idCampeonato) {

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        return [];

    }

    var slots = obterSlotsCampeonato(idCampeonato);

    var totalPartidas = 0;

    var partidasValidas = 0;

    var partidasEncerradas = true;

    var agora = new Date();

    for (var i = 0; i < partidas.length; i++) {

        var partida = partidas[i];

        if (partida.id_campeonato === idCampeonato) {

            totalPartidas++;

            if (verificarResultadosPartida(partida.id_partida)) {

                partidasValidas++;

            }

            var dataPartida = new Date(
                partida.data_hora.replace(" ", "T")
            );

            if (
                Number.isNaN(dataPartida.getTime()) ||
                dataPartida > agora
            ) {

                partidasEncerradas = false;

            }

        }

    }

    var campeonatoEncerrado =
        campeonato.data_fim !== null &&
        campeonato.data_fim !== "" &&
        campeonato.data_fim >= campeonato.data_inicio &&
        campeonato.data_fim <= obterDataAtualPainel() &&
        partidasEncerradas;

    var totalParticipantes = contarParticipantes(
        idCampeonato
    );

    var verificacoes = [

        {
            descricao: "Campeonato encerrado",
            concluido: campeonatoEncerrado
        },

        {
            descricao: "Slots cadastrados",
            concluido: slots.length > 0
        },

        {
            descricao: "Formações dos slots válidas",
            concluido: verificarFormacoesCampeonato(
                idCampeonato
            )
        },

        {
            descricao: "Pontuação por posição configurada",
            concluido: pontuacaoCampeonatoConfigurada(
                idCampeonato
            )
        },

        {
            descricao: "Partidas cadastradas",
            concluido: totalPartidas > 0
        },

        {
            descricao:
                "Resultados válidos (" +
                partidasValidas + "/" +
                totalPartidas + " partidas)",

            concluido:
                totalPartidas > 0 &&
                partidasValidas === totalPartidas
        },

        {
            descricao:
                "Participantes registrados (" +
                totalParticipantes + " jogadores)",

            concluido: totalParticipantes > 0
        }

    ];

    return verificacoes;

}


// Verifica se todas as condições foram atendidas
function campeonatoAptoPublicacao(idCampeonato) {

    var verificacoes = verificarPendenciasPublicacao(
        idCampeonato
    );

    if (verificacoes.length === 0) {

        return false;

    }

    for (var i = 0; i < verificacoes.length; i++) {

        if (verificacoes[i].concluido === false) {

            return false;

        }

    }

    return true;

}


// Exibe o checklist de conferência
function exibirChecklistPublicacao(idCampeonato) {

    var container = document.getElementById(
        "checklist_publicacao"
    );

    var verificacoes = verificarPendenciasPublicacao(
        idCampeonato
    );

    container.innerHTML = "";

    for (var i = 0; i < verificacoes.length; i++) {

        var verificacao = verificacoes[i];

        var classe = verificacao.concluido
            ? "concluido"
            : "pendente";

        var icone = verificacao.concluido
            ? "fa-circle-check"
            : "fa-circle-xmark";

        container.innerHTML += `
            <div class="item-checklist-publicacao ${classe}">

                <i class="fa-solid ${icone}"></i>

                <span>
                    ${escaparHTML(verificacao.descricao)}
                </span>

            </div>
        `;

    }

}


// Carrega a seção de publicação
function carregarPublicacao() {

    ocultarMensagemPainel("mensagem_publicacao");

    var idCampeonato = Number(
        document.getElementById(
            "campeonato_publicacao_select"
        ).value
    );

    var campeonato = obterCampeonato(idCampeonato);

    var status = document.getElementById(
        "status_publicacao"
    );

    var confirmacao = document.getElementById(
        "confirmacao_publicacao_input"
    );

    var botaoPublicar = document.getElementById(
        "btn_publicar_campeonato"
    );

    var linkRanking = document.getElementById(
        "link_ranking_publicado"
    );

    confirmacao.checked = false;

    confirmacao.disabled = true;

    botaoPublicar.disabled = true;

    botaoPublicar.hidden = false;

    linkRanking.hidden = true;

    dadosPreviaDashboard = null;

    indiceCampeaoPrevia = 0;

    indiceMVPPrevia = 0;

    if (campeonato === null) {

        status.textContent = "--";

        document.getElementById(
            "checklist_publicacao"
        ).innerHTML = `
            <p class="mensagem-tabela-painel">
                Selecione um campeonato.
            </p>
        `;

        document.getElementById(
            "previa_dashboard"
        ).innerHTML = `
            <p class="mensagem-tabela-painel">
                Selecione um campeonato para visualizar a prévia.
            </p>
        `;

        return;

    }

    status.textContent = campeonato.publicado
        ? "Publicado"
        : "Não publicado";

    exibirChecklistPublicacao(idCampeonato);

    exibirPreviaDashboard(idCampeonato);

    // Campeonatos publicados não precisam ser publicados novamente
    if (campeonato.publicado === true) {

        botaoPublicar.hidden = true;

        linkRanking.hidden = false;

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Este campeonato já está publicado. As alterações realizadas nos registros serão consideradas na classificação.",
            "informacao"
        );

        return;

    }

    if (campeonatoAptoPublicacao(idCampeonato)) {

        confirmacao.disabled = false;

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Todos os requisitos foram atendidos. Confira a prévia e confirme a publicação.",
            "sucesso"
        );

    } else {

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Resolva as pendências antes de publicar o campeonato.",
            "aviso"
        );

    }

}


// Exibe a prévia completa da Dashboard
function exibirPreviaDashboard(idCampeonato) {

    var container = document.getElementById(
        "previa_dashboard"
    );

    dadosPreviaDashboard = obterDadosDashboard(
        idCampeonato
    );

    if (
        dadosPreviaDashboard === null ||
        dadosPreviaDashboard.classificacao.length === 0
    ) {

        container.innerHTML = `
            <p class="mensagem-tabela-painel">
                Não existem resultados suficientes para gerar a prévia.
            </p>
        `;

        return;

    }

    var dados = dadosPreviaDashboard;

    var tituloPrevia = campeonatoAptoPublicacao(idCampeonato)
        ? "PRÉVIA DA CLASSIFICAÇÃO FINAL"
        : "PRÉVIA PROVISÓRIA DA CLASSIFICAÇÃO";

    var linhasClassificacao = "";

    for (var i = 0; i < dados.classificacao.length; i++) {

        var equipe = dados.classificacao[i];

        var classePosicao = "";

        if (equipe.posicao === 1) {

            classePosicao = "primeiro-lugar";

        } else if (equipe.posicao === 2) {

            classePosicao = "segundo-lugar";

        } else if (equipe.posicao === 3) {

            classePosicao = "terceiro-lugar";

        }

        var nicknames = [];

        for (var j = 0; j < equipe.jogadores.length; j++) {

            nicknames.push(
                escaparHTML(equipe.jogadores[j].nickname)
            );

        }

        linhasClassificacao += `
            <tr class="${classePosicao}">

                <td>${equipe.posicao}º</td>

                <td>${nicknames.join(" / ")}</td>

                <td>${equipe.wwcd}</td>

                <td>${equipe.pa}</td>

                <td>${equipe.pp}</td>

                <td>${equipe.pt}</td>

            </tr>
        `;

    }

    container.innerHTML = `
        <h2 class="titulo-previa-dashboard">
            ${tituloPrevia}
        </h2>

        <p class="descricao-card-painel">
            ${escaparHTML(dados.campeonato.nome)}
            |
            ${formatarModalidade(dados.campeonato.modalidade)}
        </p>

        <div class="indicadores-previa">

            <article class="kpi-previa">

                <i class="fa-solid fa-trophy"></i>

                <h3>CAMPEÃO</h3>

                <div id="conteudo_campeao_previa"></div>

            </article>

            <article class="kpi-previa">

                <i class="fa-solid fa-crosshairs"></i>

                <h3>MVP</h3>

                <div id="conteudo_mvp_previa"></div>

            </article>

            <article class="kpi-previa">

                <i class="fa-solid fa-users"></i>

                <h3>PARTICIPANTES</h3>

                <span class="valor-kpi-previa">
                    ${dados.participantes}
                </span>

                <p>Jogadores participantes</p>

            </article>

        </div>

        <h3 class="titulo-classificacao-previa">
            CLASSIFICAÇÃO GERAL
        </h3>

        <div class="container-tabela-painel">

            <table class="tabela-painel tabela-previa-dashboard">

                <thead>

                    <tr>

                        <th>POS</th>

                        <th>JOGADORES</th>

                        <th>WWCD</th>

                        <th>PA</th>

                        <th>PP</th>

                        <th>PT</th>

                    </tr>

                </thead>

                <tbody>

                    ${linhasClassificacao}

                </tbody>

            </table>

        </div>
    `;

    indiceCampeaoPrevia = 0;

    indiceMVPPrevia = 0;

    exibirCampeaoPrevia();

    exibirMVPPrevia();

}


// Exibe o campeão selecionado no carrossel
function exibirCampeaoPrevia() {

    var container = document.getElementById(
        "conteudo_campeao_previa"
    );

    if (
        container === null ||
        dadosPreviaDashboard === null
    ) {

        return;

    }

    var campeoes = dadosPreviaDashboard.campeoes;

    if (campeoes.length === 0) {

        container.innerHTML = "<p>Sem campeão definido.</p>";

        return;

    }

    var campeao = campeoes[indiceCampeaoPrevia];

    var integrantes = `
        <div class="integrantes-previa">
    `;

    for (var i = 0; i < campeao.jogadores.length; i++) {

        var jogador = campeao.jogadores[i];

        integrantes += `
            <div class="jogador-previa">

                <img
                    src="${escaparHTML(obterFotoJogador(jogador.foto))}"
                    alt="Foto de ${escaparHTML(jogador.nickname)}">

                <span>
                    ${escaparHTML(jogador.nickname)}
                </span>

            </div>
        `;

    }

    integrantes += `</div>`;

    var carrossel = "";

    if (campeoes.length > 1) {

        carrossel = `
            <div class="carrossel-previa">

                <button
                    type="button"
                    aria-label="Campeão anterior"
                    onclick="alterarCampeaoPrevia(-1)">

                    <i class="fa-solid fa-chevron-left"></i>

                </button>

                <span>
                    ${indiceCampeaoPrevia + 1}/${campeoes.length}
                </span>

                <button
                    type="button"
                    aria-label="Próximo campeão"
                    onclick="alterarCampeaoPrevia(1)">

                    <i class="fa-solid fa-chevron-right"></i>

                </button>

            </div>
        `;

    }

    container.innerHTML = `
        ${integrantes}

        <span class="valor-kpi-previa">
            ${campeao.pt}
        </span>

        <p>Pontos totais</p>

        ${carrossel}
    `;

}


// Altera o campeão exibido
function alterarCampeaoPrevia(direcao) {

    if (
        dadosPreviaDashboard === null ||
        dadosPreviaDashboard.campeoes.length === 0
    ) {

        return;

    }

    var total = dadosPreviaDashboard.campeoes.length;

    indiceCampeaoPrevia =
        (indiceCampeaoPrevia + direcao + total) % total;

    exibirCampeaoPrevia();

}


// Exibe o MVP selecionado no carrossel
function exibirMVPPrevia() {

    var container = document.getElementById(
        "conteudo_mvp_previa"
    );

    if (
        container === null ||
        dadosPreviaDashboard === null
    ) {

        return;

    }

    var mvps = dadosPreviaDashboard.mvps;

    if (mvps.length === 0) {

        container.innerHTML = "<p>Sem MVP definido.</p>";

        return;

    }

    var mvp = mvps[indiceMVPPrevia];

    var carrossel = "";

    if (mvps.length > 1) {

        carrossel = `
            <div class="carrossel-previa">

                <button
                    type="button"
                    aria-label="MVP anterior"
                    onclick="alterarMVPPrevia(-1)">

                    <i class="fa-solid fa-chevron-left"></i>

                </button>

                <span>
                    ${indiceMVPPrevia + 1}/${mvps.length}
                </span>

                <button
                    type="button"
                    aria-label="Próximo MVP"
                    onclick="alterarMVPPrevia(1)">

                    <i class="fa-solid fa-chevron-right"></i>

                </button>

            </div>
        `;

    }

    container.innerHTML = `
        <img
            class="foto-mvp-previa"
            src="${escaparHTML(obterFotoJogador(mvp.foto))}"
            alt="Foto de ${escaparHTML(mvp.nickname)}">

        <p>
            ${escaparHTML(mvp.nickname)}
        </p>

        <span class="valor-kpi-previa">
            ${mvp.abates_reais}
        </span>

        <p>Abates</p>

        ${carrossel}
    `;

}


// Altera o MVP exibido
function alterarMVPPrevia(direcao) {

    if (
        dadosPreviaDashboard === null ||
        dadosPreviaDashboard.mvps.length === 0
    ) {

        return;

    }

    var total = dadosPreviaDashboard.mvps.length;

    indiceMVPPrevia =
        (indiceMVPPrevia + direcao + total) % total;

    exibirMVPPrevia();

}


// Controla a habilitação do botão de publicação
function verificarConfirmacaoPublicacao() {

    var idCampeonato = Number(
        document.getElementById(
            "campeonato_publicacao_select"
        ).value
    );

    var campeonato = obterCampeonato(idCampeonato);

    var confirmacao = document.getElementById(
        "confirmacao_publicacao_input"
    );

    var botaoPublicar = document.getElementById(
        "btn_publicar_campeonato"
    );

    botaoPublicar.disabled =
        campeonato === null ||
        campeonato.publicado === true ||
        !confirmacao.checked ||
        !campeonatoAptoPublicacao(idCampeonato);

}


// Publica o campeonato
function publicarCampeonato() {

    var idCampeonato = Number(
        document.getElementById(
            "campeonato_publicacao_select"
        ).value
    );

    var campeonato = obterCampeonato(idCampeonato);

    if (campeonato === null) {

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Selecione um campeonato.",
            "erro"
        );

        return;

    }

    if (campeonato.publicado === true) {

        return;

    }

    // Valida novamente todas as condições
    if (!campeonatoAptoPublicacao(idCampeonato)) {

        carregarPublicacao();

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Existem pendências que impedem a publicação.",
            "erro"
        );

        return;

    }

    var confirmacao = document.getElementById(
        "confirmacao_publicacao_input"
    );

    if (!confirmacao.checked) {

        exibirMensagemPainel(
            "mensagem_publicacao",
            "Confirme a conferência dos resultados.",
            "erro"
        );

        return;

    }

    var publicar = confirm(
        "Deseja publicar o campeonato " +
        campeonato.nome +
        "?"
    );

    if (publicar === false) {

        return;

    }

    // Atualiza o status do campeonato
    campeonato.publicado = true;

    atualizarVisaoGeral();

    listarCampeonatos();

    carregarPublicacao();

    exibirMensagemPainel(
        "mensagem_publicacao",
        "Campeonato publicado com sucesso no ambiente simulado!",
        "sucesso"
    );

}




/* ==================================================
   INICIALIZAÇÃO DO PAINEL
   ================================================== */

atualizarVisaoGeral();

listarJogadores();

listarCampeonatos();

atualizarSeletoresCampeonatos();
