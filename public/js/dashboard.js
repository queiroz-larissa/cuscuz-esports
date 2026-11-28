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
// DADOS TEMPORÁRIOS PARA TESTES
// ==========================================

campeonatos = [
    {
        id_campeonato: 2,
        nome: "Cuscuz Championship #2",
        modalidade: "duo",
        data_inicio: "2026-11-21",
        data_fim: "2026-11-22",
        publicado: true
    },
    {
        id_campeonato: 1,
        nome: "Cuscuz Championship #1",
        modalidade: "squad",
        data_inicio: "2026-11-14",
        data_fim: "2026-11-15",
        publicado: true
    },
    {
        id_campeonato: 3,
        nome: "Cuscuz Championship #3",
        modalidade: "solo",
        data_inicio: "2026-11-25",
        data_fim: "2026-11-26",
        publicado: false
    }
];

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

var campeoesTeste = [
    {
        id_campeonato: 2,
        pt: 185,
        integrantes: [
            {
                nickname: "cZ EURO",
                foto: "../assets/imgs/jogadores/euro.png"
            },
            {
                nickname: "cZ JHAYCE",
                foto: "../assets/imgs/jogadores/jhayce.png"
            }
        ]
    },

    {
        id_campeonato: 2,
        pt: 185,
        integrantes: [
            {
                nickname: "cZ MIH",
                foto: "../assets/imgs/jogadores/mih.png"
            },
            {
                nickname: "cZ CAUAZERA",
                foto: "../assets/imgs/jogadores/cauazera.png"
            }
        ]
    },

    {
        id_campeonato: 1,
        pt: 320,
        integrantes: [
            {
                nickname: "cZ EURO",
                foto: "../assets/imgs/jogadores/euro.png"
            },
            {
                nickname: "cZ JHAYCE",
                foto: "../assets/imgs/jogadores/jhayce.png"
            },
            {
                nickname: "cZ MIH",
                foto: "../assets/imgs/jogadores/mih.png"
            },
            {
                nickname: "cZ CAUAZERA",
                foto: "../assets/imgs/jogadores/cauazera.png"
            }
        ]
    }
];

var mvpsTeste = [
    {
        id_campeonato: 2,
        nickname: "cZ JHAYCE",
        foto: "../assets/imgs/jogadores/jhayce.png",
        kills: 28
    },
    {
        id_campeonato: 1,
        nickname: "cZ EURO",
        foto: "../assets/imgs/jogadores/euro.png",
        kills: 42
    },
    {
        id_campeonato: 2,
        nickname: "cZ MIH",
        foto: "../assets/imgs/jogadores/mih.png",
        kills: 28
    }
];

var participantesTeste = [
    {
        id_campeonato: 2,
        total: 32
    },
    {
        id_campeonato: 1,
        total: 64
    }
];

// ==========================================
// DADOS TEMPORÁRIOS - CLASSIFICAÇÃO GERAL
// ==========================================

var classificacaoTeste = [
    {
        id_campeonato: 2,
        posicao: 1,
        integrantes: ["cZ EURO", "cZ JHAYCE"],
        wwcd: 2,
        pa: 105,
        pp: 80,
        pt: 185
    },
    {
        id_campeonato: 2,
        posicao: 1,
        integrantes: ["cZ MIH", "cZ CAUAZERA"],
        wwcd: 2,
        pa: 105,
        pp: 80,
        pt: 185
    },
    {
        id_campeonato: 2,
        posicao: 2,
        integrantes: ["cZ SODARIO", "cZ SOLZINHA"],
        wwcd: 1,
        pa: 90,
        pp: 65,
        pt: 155
    },
    {
        id_campeonato: 2,
        posicao: 3,
        integrantes: ["cZ PLAYER05", "cZ PLAYER06"],
        wwcd: 0,
        pa: 75,
        pp: 50,
        pt: 125
    },
    {
        id_campeonato: 2,
        posicao: 4,
        integrantes: ["cZ PLAYER07", "cZ PLAYER08"],
        wwcd: 0,
        pa: 60,
        pp: 40,
        pt: 100
    },
    {
        id_campeonato: 1,
        posicao: 1,
        integrantes: [
            "cZ EURO",
            "cZ MIH",
            "cZ JHAYCE",
            "cZ CAUAZERA"
        ],
        wwcd: 3,
        pa: 200,
        pp: 120,
        pt: 320
    },
    {
        id_campeonato: 1,
        posicao: 2,
        integrantes: [
            "cZ SODARIO",
            "cZ SOLZINHA",
            "cZ PLAYER05",
            "cZ PLAYER06"
        ],
        wwcd: 2,
        pa: 180,
        pp: 100,
        pt: 280
    },
    {
        id_campeonato: 1,
        posicao: 3,
        integrantes: [
            "cZ PLAYER07",
            "cZ PLAYER08",
            "cZ PLAYER09",
            "cZ PLAYER10"
        ],
        wwcd: 1,
        pa: 150,
        pp: 90,
        pt: 240
    },
    {
        id_campeonato: 1,
        posicao: 4,
        integrantes: [
            "cZ PLAYER11",
            "cZ PLAYER12",
            "cZ PLAYER13",
            "cZ PLAYER14"
        ],
        wwcd: 0,
        pa: 120,
        pp: 70,
        pt: 190
    }
];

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
    killsMvp.textContent = mvp.kills;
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
        colunaIntegrantes.textContent = equipe.integrantes.join(" · ");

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

function carregarDashboard() {

    campeoes = campeoesTeste.filter(
        campeao => campeao.id_campeonato == campeonatoSelecionado
    );

    mvps = mvpsTeste.filter(
        mvp => mvp.id_campeonato == campeonatoSelecionado
    );

    classificacao = classificacaoTeste.filter(equipe => equipe.id_campeonato == campeonatoSelecionado);

    var participantes = participantesTeste.find(
        participante => participante.id_campeonato == campeonatoSelecionado
    );

    if (participantes != undefined) {
        totalParticipantes = participantes.total;
    } else {
        totalParticipantes = 0;
    }

    exibirCampeao();
    exibirMvp();
    exibirParticipantes();
    exibirClassificacao();

    atualizarCarrosselCampeao();
    atualizarCarrosselMvp();
}

function listarCampeonatos() {

    var selectCampeonato = document.getElementById("select_campeonato");

    var campeonatosPublicados = campeonatos.filter(
        campeonato => campeonato.publicado == true
    );

    campeonatosPublicados.sort(
        (a, b) => new Date(b.data_fim) - new Date(a.data_fim)
    );

    selectCampeonato.innerHTML = "";

    if (campeonatosPublicados.length == 0) {
        selectCampeonato.innerHTML =
            '<option value="">Nenhum campeonato disponível</option>';

        campeonatoSelecionado = null;
        return;
    }

    for (var i = 0; i < campeonatosPublicados.length; i++) {

        var campeonato = campeonatosPublicados[i];

        var opcao = document.createElement("option");

        opcao.value = campeonato.id_campeonato;
        opcao.textContent = campeonato.nome;

        selectCampeonato.appendChild(opcao);
    }

    campeonatoSelecionado = campeonatosPublicados[0].id_campeonato;

    selectCampeonato.value = campeonatoSelecionado;

    console.log("Campeonato selecionado:", campeonatoSelecionado);
}

// ==========================================
// INICIALIZAÇÃO DA DASHBOARD
// ==========================================

listarCampeonatos();
carregarDashboard();