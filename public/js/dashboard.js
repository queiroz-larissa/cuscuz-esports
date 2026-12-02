// ==========================================
// CUSCUZ ESPORTS - DASHBOARD RANKING
// ==========================================

// VARIÁVEIS GLOBAIS

var campeonatos = [];
var campeonatoSelecionado = null;

var campeoes = [];
var mvps = [];
var classificacao = [];
var totalParticipantes = 0;

var avatarPadrao = "../assets/imgs/jogadores/avatar-padrao.png";

// CONTROLE DOS CARROSSÉIS

var indiceCampeao = 0;
var indiceMvp = 0;

// ==========================================
// FILTRO DE CAMPEONATOS
// ==========================================

function alterarCampeonato() {

    var selectCampeonato = document.getElementById("select_campeonato");

    campeonatoSelecionado = Number(selectCampeonato.value);

    indiceCampeao = 0;
    indiceMvp = 0;

    console.log("Campeonato selecionado:", campeonatoSelecionado);

    carregarDashboard();
}

// ==========================================
// KPI CAMPEÃO
// ==========================================

function exibirCampeao() {

    var integrantesCampeao = document.getElementById("integrantes_campeao");
    var ptCampeao = document.getElementById("pt_campeao");

    integrantesCampeao.innerHTML = "";

    if (campeoes.length == 0) {
        ptCampeao.textContent = "--";
        return;
    }

    var campeao = campeoes[indiceCampeao];

    ptCampeao.textContent = campeao.pt;

    for (var i = 0; i < campeao.integrantes.length; i++) {

        var jogador = campeao.integrantes[i];

        var divIntegrante = document.createElement("div");
        divIntegrante.className = "integrante-campeao";

        var imagem = document.createElement("img");
        imagem.src = jogador.foto || avatarPadrao;
        imagem.alt = jogador.nickname;

        imagem.onerror = function () {
            this.onerror = null;
            this.src = avatarPadrao;
        };

        var nickname = document.createElement("span");
        nickname.textContent = jogador.nickname;

        divIntegrante.appendChild(imagem);
        divIntegrante.appendChild(nickname);

        integrantesCampeao.appendChild(divIntegrante);
    }
}

// ==========================================
// CARROSSEL DE CAMPEÕES
// ==========================================

function atualizarCarrosselCampeao() {

    var carrossel = document.getElementById("carrossel_campeao");
    var contador = document.getElementById("contador_campeao");

    if (campeoes.length > 1) {

        carrossel.hidden = false;

        contador.textContent =
            (indiceCampeao + 1) + " / " + campeoes.length;

    } else {

        carrossel.hidden = true;
        contador.textContent = "";
    }
}

function campeaoAnterior() {

    if (campeoes.length <= 1) {
        return;
    }

    indiceCampeao--;

    if (indiceCampeao < 0) {
        indiceCampeao = campeoes.length - 1;
    }

    exibirCampeao();
    atualizarCarrosselCampeao();
}

function campeaoProximo() {

    if (campeoes.length <= 1) {
        return;
    }

    indiceCampeao++;

    if (indiceCampeao >= campeoes.length) {
        indiceCampeao = 0;
    }

    exibirCampeao();
    atualizarCarrosselCampeao();
}

// ==========================================
// KPI MVP
// ==========================================

function exibirMvp() {

    var fotoMvp = document.getElementById("foto_mvp");
    var nicknameMvp = document.getElementById("nickname_mvp");
    var killsMvp = document.getElementById("kills_mvp");

    fotoMvp.innerHTML = "";

    if (mvps.length == 0) {
        nicknameMvp.textContent = "--";
        killsMvp.textContent = "--";
        return;
    }

    var mvp = mvps[indiceMvp];

    var imagem = document.createElement("img");

    imagem.src = mvp.foto || avatarPadrao;
    imagem.alt = mvp.nickname;

    imagem.onerror = function () {
        this.onerror = null;
        this.src = avatarPadrao;
    };

    fotoMvp.appendChild(imagem);

    nicknameMvp.textContent = mvp.nickname;
    killsMvp.textContent = mvp.abates_reais;
}

// ==========================================
// CARROSSEL DE MVPS
// ==========================================

function atualizarCarrosselMvp() {

    var carrossel = document.getElementById("carrossel_mvp");
    var contador = document.getElementById("contador_mvp");

    if (mvps.length > 1) {

        carrossel.hidden = false;

        contador.textContent =
            (indiceMvp + 1) + " / " + mvps.length;

    } else {

        carrossel.hidden = true;
        contador.textContent = "";
    }
}

function mvpAnterior() {

    if (mvps.length <= 1) {
        return;
    }

    indiceMvp--;

    if (indiceMvp < 0) {
        indiceMvp = mvps.length - 1;
    }

    exibirMvp();
    atualizarCarrosselMvp();
}

function mvpProximo() {

    if (mvps.length <= 1) {
        return;
    }

    indiceMvp++;

    if (indiceMvp >= mvps.length) {
        indiceMvp = 0;
    }

    exibirMvp();
    atualizarCarrosselMvp();
}

// ==========================================
// KPI PARTICIPANTES
// ==========================================

function exibirParticipantes() {

    var quantidadeParticipantes = document.getElementById("total_participantes");

    quantidadeParticipantes.textContent = totalParticipantes;
}

// ==========================================
// TABELA DE CLASSIFICAÇÃO GERAL
// ==========================================

function exibirClassificacao() {

    var tbody = document.getElementById("tbody_classificacao");

    tbody.innerHTML = "";

    if (classificacao.length == 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="mensagem-ranking">
                    Nenhum resultado disponível.
                </td>
            </tr>
        `;

        return;
    }

    for (var i = 0; i < classificacao.length; i++) {

        var equipe = classificacao[i];

        var linha = document.createElement("tr");

        // DESTAQUE DAS PRIMEIRAS COLOCAÇÕES

        if (equipe.posicao == 1) {
            linha.className = "posicao-ouro";
        } else if (equipe.posicao == 2) {
            linha.className = "posicao-prata";
        } else if (equipe.posicao == 3) {
            linha.className = "posicao-bronze";
        }

        // COLUNA POSIÇÃO

        var colunaPosicao = document.createElement("td");
        colunaPosicao.textContent = equipe.posicao + "º";

        // COLUNA INTEGRANTES

        var colunaIntegrantes = document.createElement("td");
        var nicknames = [];

        for (var j = 0; j < equipe.integrantes.length; j++) {

            nicknames.push(equipe.integrantes[j].nickname);

        }

        colunaIntegrantes.textContent = nicknames.join(" · ");

        // COLUNA WWCD

        var colunaWwcd = document.createElement("td");
        colunaWwcd.textContent = equipe.wwcd;

        // COLUNA PA

        var colunaPa = document.createElement("td");
        colunaPa.textContent = equipe.pa;

        // COLUNA PP

        var colunaPp = document.createElement("td");
        colunaPp.textContent = equipe.pp;

        // COLUNA PT

        var colunaPt = document.createElement("td");
        colunaPt.textContent = equipe.pt;

        // ADICIONAR AS COLUNAS À LINHA

        linha.appendChild(colunaPosicao);
        linha.appendChild(colunaIntegrantes);
        linha.appendChild(colunaWwcd);
        linha.appendChild(colunaPa);
        linha.appendChild(colunaPp);
        linha.appendChild(colunaPt);

        // ADICIONAR A LINHA À TABELA

        tbody.appendChild(linha);
    }
}


// ==========================================
// CARREGAMENTO DA DASHBOARD
// ==========================================

function atualizarDashboard() {

    exibirCampeao();
    exibirMvp();
    exibirParticipantes();
    exibirClassificacao();

    atualizarCarrosselCampeao();
    atualizarCarrosselMvp();
}

function limparDashboard() {

    campeoes = [];
    mvps = [];
    classificacao = [];
    totalParticipantes = 0;

    indiceCampeao = 0;
    indiceMvp = 0;

    atualizarDashboard();
}

function carregarDashboard() {

    limparDashboard();

    if (!campeonatoSelecionado) {
        return;
    }

    var idSolicitado = campeonatoSelecionado;

    fetch("/dashboard/ranking/" + idSolicitado, {
        method: "GET"
    })
        .then(function (resposta) {

            if (!resposta.ok) {
                throw new Error("Erro ao consultar ranking.");
            }

            return resposta.json();

        })
        .then(function (dados) {

            if (idSolicitado != campeonatoSelecionado) {
                return;
            }

            campeoes = dados.campeoes;
            mvps = dados.mvps;
            classificacao = dados.classificacao;
            totalParticipantes = dados.participantes;

            indiceCampeao = 0;
            indiceMvp = 0;

            atualizarDashboard();

        })
        .catch(function (erro) {

            console.log(erro);

            if (idSolicitado != campeonatoSelecionado) {
                return;
            }

            limparDashboard();

            document.getElementById(
                "tbody_classificacao"
            ).innerHTML = `
                <tr>
                    <td colspan="6" class="mensagem-ranking">
                        Não foi possível carregar os resultados.
                    </td>
                </tr>
            `;

        });
}

// ==========================================
// LISTAGEM DE CAMPEONATOS PUBLICADOS
// ==========================================

function listarCampeonatos() {

    var selectCampeonato = document.getElementById(
        "select_campeonato"
    );

    selectCampeonato.innerHTML =
        '<option value="">Carregando campeonatos...</option>';

    selectCampeonato.disabled = true;

    fetch("/dashboard/campeonatos", {
        method: "GET"
    })
        .then(function (resposta) {

            if (!resposta.ok) {
                throw new Error("Erro ao listar campeonatos.");
            }

            return resposta.json();

        })
        .then(function (dados) {

            campeonatos = dados;

            selectCampeonato.innerHTML = "";

            if (campeonatos.length == 0) {

                selectCampeonato.innerHTML =
                    '<option value="">Nenhum campeonato disponível</option>';

                campeonatoSelecionado = null;

                limparDashboard();

                return;
            }

            for (var i = 0; i < campeonatos.length; i++) {

                var campeonato = campeonatos[i];

                var opcao = document.createElement("option");

                opcao.value = campeonato.id_campeonato;
                opcao.textContent = campeonato.nome;

                selectCampeonato.appendChild(opcao);
            }

            campeonatoSelecionado = Number(
                campeonatos[0].id_campeonato
            );

            selectCampeonato.value = campeonatoSelecionado;
            selectCampeonato.disabled = false;

            carregarDashboard();

        })
        .catch(function (erro) {

            console.log(erro);

            campeonatoSelecionado = null;

            selectCampeonato.innerHTML =
                '<option value="">Erro ao carregar campeonatos</option>';

            limparDashboard();

        });
}

// ==========================================
// INICIALIZAÇÃO DA DASHBOARD
// ==========================================

limparDashboard();
listarCampeonatos();