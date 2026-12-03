var painelModel = require("../models/painelModel");
var uploadFoto = require("../utils/uploadFoto");

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function idValido(id) {
    return Number.isInteger(id) && id > 0;
}

function inteiroValido(valor, minimo) {
    return Number.isInteger(valor) && valor >= minimo;
}

function textoValido(valor, limite) {

    return typeof valor === "string" &&
        valor.trim().length > 0 &&
        valor.trim().length <= limite;

}

function dataValida(data) {

    if (
        typeof data !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data)
    ) {
        return false;
    }

    var dataConvertida = new Date(data + "T00:00:00Z");

    return !isNaN(dataConvertida.getTime()) &&
        dataConvertida.toISOString().substring(0, 10) === data;

}

function responderErro(res, erro) {

    console.error(erro.code || erro.message);

    if (erro.code === "ER_DUP_ENTRY") {

        return res.status(409).json({
            mensagem: "Já existe um registro com esses dados."
        });

    }

    if (
        erro.code === "ER_ROW_IS_REFERENCED_2" ||
        erro.code === "ER_NO_REFERENCED_ROW_2"
    ) {

        return res.status(409).json({
            mensagem: "A operação não pode ser realizada devido aos vínculos existentes."
        });

    }

    return res.status(500).json({
        mensagem: "Não foi possível realizar a operação."
    });

}


// ==========================================
// CARREGAMENTO DOS DADOS DO PAINEL
// ==========================================

function carregarDados(req, res) {

    Promise.all([

        painelModel.listarJogadores(),
        painelModel.listarCampeonatos(),
        painelModel.listarSlots(),
        painelModel.listarIntegrantes(),
        painelModel.listarPontuacoes(),
        painelModel.listarPartidas(),
        painelModel.listarResultados(),
        painelModel.listarParticipacoes()

    ]).then(function (resultados) {

        res.status(200).json({

            jogadores: resultados[0],
            campeonatos: resultados[1],
            slotsCampeonato: resultados[2],
            slotsJogadores: resultados[3],
            pontuacoesPosicao: resultados[4],
            partidas: resultados[5],
            resultadosSlotPartida: resultados[6],
            participacoesJogadores: resultados[7]

        });

    }).catch(function (erro) {

        uploadFoto.excluirFoto(novaFoto);

        responderErro(res, erro);

    });

}

// ==========================================
// GERENCIAMENTO DE JOGADORES
// ==========================================

function salvarJogador(req, res) {

    var id = req.params.id === undefined
        ? null
        : Number(req.params.id);

    var nome = req.body.nome;
    var nickname = req.body.nickname;
    var pubgId = req.body.pubg_id;
    var foto = req.body.foto;
    var novaFoto = null;

    if (id !== null && !idValido(id)) {

        return res.status(400).json({
            mensagem: "Identificador inválido."
        });

    }

    if (!textoValido(nickname, 20)) {

        return res.status(400).json({
            mensagem: "Informe um nickname válido de até 20 caracteres."
        });

    }

    if (
        nome != null && nome !== "" &&
        !textoValido(nome, 100)
    ) {

        return res.status(400).json({
            mensagem: "Nome inválido."
        });

    }

    if (
        pubgId != null && pubgId !== "" &&
        !textoValido(pubgId, 20)
    ) {

        return res.status(400).json({
            mensagem: "ID do PUBG inválido."
        });

    }

    // Processa uma nova imagem enviada pelo administrador

    if (typeof foto === "string" &&
        foto.indexOf("data:image/") === 0) {

        try {

            novaFoto = uploadFoto.salvarFoto(foto);

            foto = novaFoto;

        } catch (erro) {

            return res.status(400).json({
                mensagem: erro.message
            });

        }

    }

    // Valida o caminho da imagem

    if (
        foto != null && foto !== "" &&
        (
            typeof foto !== "string" ||
            foto.length > 255 ||
            !/^(\/|\.\.\/|\.\/)?assets\/imgs\/jogadores\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/i.test(foto)
        )
    ) {

        return res.status(400).json({
            mensagem: "Caminho da foto inválido."
        });

    }

    nome = nome ? nome.trim() : null;
    nickname = nickname.trim();
    pubgId = pubgId ? pubgId.trim() : null;
    foto = foto || null;

    if (id === null) {

        painelModel.cadastrarJogador(
            nome,
            nickname,
            pubgId,
            foto

        ).then(function (resultado) {

            res.status(201).json({
                mensagem: "Jogador cadastrado com sucesso!",
                id_jogador: resultado.insertId
            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

    } else {

        painelModel.buscarJogador(id)

            .then(function (jogadores) {

                if (jogadores.length === 0) {

                    uploadFoto.excluirFoto(novaFoto);

                    return res.status(404).json({
                        mensagem: "Jogador não encontrado."
                    });

                }

                return painelModel.atualizarJogador(
                    id,
                    nome,
                    nickname,
                    pubgId,
                    foto

                ).then(function () {

                    res.status(200).json({
                        mensagem: "Jogador atualizado com sucesso!"
                    });

                });

            }).catch(function (erro) {

                uploadFoto.excluirFoto(novaFoto);

                responderErro(res, erro);

            });

    }

}


function excluirJogador(req, res) {

    var id = Number(req.params.id);

    if (!idValido(id)) {

        return res.status(400).json({
            mensagem: "Identificador inválido."
        });

    }

    painelModel.verificarVinculosJogador(id)

        .then(function (resultado) {

            if (Number(resultado[0].total) > 0) {

                return res.status(409).json({
                    mensagem: "O jogador possui vínculos com campeonatos."
                });

            }

            return painelModel.excluirJogador(id)

                .then(function (resultado) {

                    if (resultado.affectedRows === 0) {

                        return res.status(404).json({
                            mensagem: "Jogador não encontrado."
                        });

                    }

                    res.status(200).json({
                        mensagem: "Jogador excluído com sucesso!"
                    });

                });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// GERENCIAMENTO DE CAMPEONATOS
// ==========================================

function salvarCampeonato(req, res) {

    var id = req.params.id === undefined
        ? null
        : Number(req.params.id);

    var nome = req.body.nome;
    var modalidade = req.body.modalidade;
    var dataInicio = req.body.data_inicio;
    var dataFim = req.body.data_fim || null;

    if (id !== null && !idValido(id)) {

        return res.status(400).json({
            mensagem: "Identificador inválido."
        });

    }

    if (!textoValido(nome, 100)) {

        return res.status(400).json({
            mensagem: "Informe um nome válido para o campeonato."
        });

    }

    if (!["solo", "duo", "squad"].includes(modalidade)) {

        return res.status(400).json({
            mensagem: "Modalidade inválida."
        });

    }

    if (
        !dataValida(dataInicio) ||
        (dataFim !== null && !dataValida(dataFim))
    ) {

        return res.status(400).json({
            mensagem: "Informe datas válidas."
        });

    }

    if (dataFim !== null && dataFim < dataInicio) {

        return res.status(400).json({
            mensagem: "A data final não pode ser anterior à inicial."
        });

    }

    nome = nome.trim();

    if (id === null) {

        painelModel.cadastrarCampeonato(
            nome,
            modalidade,
            dataInicio,
            dataFim

        ).then(function (resultado) {

            res.status(201).json({
                mensagem: "Campeonato cadastrado com sucesso!",
                id_campeonato: resultado.insertId
            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

    } else {

        Promise.all([

            painelModel.buscarCampeonato(id),
            painelModel.verificarVinculosCampeonato(id),
            painelModel.listarPartidas()

        ]).then(function (resultados) {

            if (resultados[0].length === 0) {

                return res.status(404).json({
                    mensagem: "Campeonato não encontrado."
                });

            }

            var campeonato = resultados[0][0];
            var vinculos = resultados[1][0];
            var partidas = resultados[2];

            if (
                campeonato.modalidade !== modalidade &&
                Number(vinculos.total_slots) > 0
            ) {

                return res.status(409).json({
                    mensagem: "Não é possível alterar a modalidade de um campeonato com slots."
                });

            }

            for (var i = 0; i < partidas.length; i++) {

                if (partidas[i].id_campeonato === id) {

                    var dataPartida =
                        partidas[i].data_hora.substring(0, 10);

                    if (
                        dataPartida < dataInicio ||
                        (dataFim !== null && dataPartida > dataFim)
                    ) {

                        return res.status(409).json({
                            mensagem: "Existem partidas fora do período informado."
                        });

                    }

                }

            }

            var hoje = new Date().toLocaleDateString("sv-SE", {
                timeZone: "America/Sao_Paulo"
            });

            if (
                campeonato.publicado &&
                (dataFim === null || dataFim > hoje)
            ) {

                return res.status(409).json({
                    mensagem: "Um campeonato publicado deve possuir data de encerramento válida."
                });

            }

            return painelModel.atualizarCampeonato(
                id,
                nome,
                modalidade,
                dataInicio,
                dataFim

            ).then(function () {

                res.status(200).json({
                    mensagem: "Campeonato atualizado com sucesso!"
                });

            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

    }

}


function excluirCampeonato(req, res) {

    var id = Number(req.params.id);

    if (!idValido(id)) {

        return res.status(400).json({
            mensagem: "Identificador inválido."
        });

    }

    painelModel.verificarVinculosCampeonato(id)

        .then(function (resultado) {

            var vinculos = resultado[0];

            if (
                Number(vinculos.total_slots) > 0 ||
                Number(vinculos.total_partidas) > 0
            ) {

                return res.status(409).json({
                    mensagem: "Exclua os slots e as partidas antes de excluir o campeonato."
                });

            }

            return painelModel.excluirCampeonato(id)

                .then(function (resultado) {

                    if (resultado.affectedRows === 0) {

                        return res.status(404).json({
                            mensagem: "Campeonato não encontrado."
                        });

                    }

                    res.status(200).json({
                        mensagem: "Campeonato excluído com sucesso!"
                    });

                });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// PONTUAÇÃO POR POSIÇÃO
// ==========================================

function salvarPontuacao(req, res) {

    var idCampeonato = Number(req.params.id);
    var pontuacoes = req.body.pontuacoes;

    if (!idValido(idCampeonato)) {

        return res.status(400).json({
            mensagem: "Campeonato inválido."
        });

    }

    if (
        !Array.isArray(pontuacoes) ||
        pontuacoes.length !== 8
    ) {

        return res.status(400).json({
            mensagem: "Informe a pontuação das oito primeiras posições."
        });

    }

    var colocacoes = [];

    for (var i = 0; i < pontuacoes.length; i++) {

        var pontuacao = pontuacoes[i];

        if (
            !pontuacao ||
            !inteiroValido(pontuacao.colocacao, 1) ||
            pontuacao.colocacao > 8 ||
            !inteiroValido(pontuacao.pontos, 0) ||
            colocacoes.includes(pontuacao.colocacao)
        ) {

            return res.status(400).json({
                mensagem: "Existem posições ou pontuações inválidas."
            });

        }

        colocacoes.push(pontuacao.colocacao);

    }

    painelModel.buscarCampeonato(idCampeonato)

        .then(function (campeonatos) {

            if (campeonatos.length === 0) {

                return res.status(404).json({
                    mensagem: "Campeonato não encontrado."
                });

            }

            return painelModel.salvarPontuacaoCampeonato(
                idCampeonato,
                pontuacoes

            ).then(function () {

                res.status(200).json({
                    mensagem: "Pontuação salva com sucesso!"
                });

            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// GERENCIAMENTO DE SLOTS
// ==========================================

function salvarSlot(req, res) {

    var idSlot = req.params.id === undefined
        ? null
        : Number(req.params.id);

    var idCampeonato = req.body.id_campeonato;
    var numeroSlot = req.body.numero_slot;
    var integrantes = req.body.integrantes;

    if (
        (idSlot !== null && !idValido(idSlot)) ||
        !idValido(idCampeonato) ||
        !inteiroValido(numeroSlot, 2) ||
        !Array.isArray(integrantes) ||
        integrantes.length === 0
    ) {

        return res.status(400).json({
            mensagem: "Informe os dados válidos do slot."
        });

    }

    var jogadoresSelecionados = [];

    for (var i = 0; i < integrantes.length; i++) {

        if (
            !idValido(integrantes[i]) ||
            jogadoresSelecionados.includes(integrantes[i])
        ) {

            return res.status(400).json({
                mensagem: "Existem integrantes inválidos ou repetidos."
            });

        }

        jogadoresSelecionados.push(integrantes[i]);

    }

    Promise.all([

        painelModel.buscarCampeonato(idCampeonato),
        painelModel.listarIntegrantes(),
        painelModel.listarJogadores(),
        painelModel.listarSlots()

    ]).then(function (resultados) {

        if (resultados[0].length === 0) {

            return res.status(404).json({
                mensagem: "Campeonato não encontrado."
            });

        }

        var campeonato = resultados[0][0];
        var vinculos = resultados[1];
        var jogadores = resultados[2];
        var slots = resultados[3];

        var limite = 1;

        if (campeonato.modalidade === "duo") {
            limite = 2;
        }

        if (campeonato.modalidade === "squad") {
            limite = 4;
        }

        if (integrantes.length > limite) {

            return res.status(400).json({
                mensagem: "Quantidade de integrantes incompatível com a modalidade."
            });

        }

        for (var i = 0; i < integrantes.length; i++) {

            var jogadorExiste = false;

            for (var j = 0; j < jogadores.length; j++) {

                if (jogadores[j].id_jogador === integrantes[i]) {
                    jogadorExiste = true;
                }

            }

            if (!jogadorExiste) {

                return res.status(404).json({
                    mensagem: "Jogador não encontrado."
                });

            }

            for (var j = 0; j < vinculos.length; j++) {

                if (
                    vinculos[j].id_campeonato === idCampeonato &&
                    vinculos[j].id_jogador === integrantes[i] &&
                    vinculos[j].id_slot_campeonato !== idSlot
                ) {

                    return res.status(409).json({
                        mensagem: "Um dos jogadores já pertence a outro slot deste campeonato."
                    });

                }

            }

        }

        var slotExiste = false;

        for (var i = 0; i < slots.length; i++) {

            if (
                slots[i].id_slot_campeonato === idSlot &&
                slots[i].id_campeonato === idCampeonato
            ) {
                slotExiste = true;
            }

            if (
                slots[i].id_campeonato === idCampeonato &&
                slots[i].numero_slot === numeroSlot &&
                slots[i].id_slot_campeonato !== idSlot
            ) {

                return res.status(409).json({
                    mensagem: "Esse número de slot já está cadastrado."
                });

            }

        }

        if (idSlot === null) {

            return painelModel.cadastrarSlot(
                idCampeonato,
                numeroSlot,
                integrantes

            ).then(function (resultado) {

                res.status(201).json({
                    mensagem: "Slot cadastrado com sucesso!",
                    id_slot_campeonato: resultado.id_slot_campeonato
                });

            });

        }

        if (!slotExiste) {

            return res.status(404).json({
                mensagem: "Slot não encontrado."
            });

        }

        return painelModel.atualizarSlot(
            idSlot,
            idCampeonato,
            numeroSlot,
            integrantes

        ).then(function () {

            res.status(200).json({
                mensagem: "Slot atualizado com sucesso!"
            });

        });

    }).catch(function (erro) {

        if (
            erro.message ===
            "Não é possível alterar integrantes de um slot com resultados."
        ) {

            return res.status(409).json({
                mensagem: erro.message
            });

        }

        responderErro(res, erro);

    });

}


function excluirSlot(req, res) {

    var idSlot = Number(req.params.id);

    if (!idValido(idSlot)) {

        return res.status(400).json({
            mensagem: "Slot inválido."
        });

    }

    painelModel.verificarResultadosSlot(idSlot)

        .then(function (resultado) {

            if (Number(resultado[0].total) > 0) {

                return res.status(409).json({
                    mensagem: "Não é possível excluir um slot com resultados."
                });

            }

            return painelModel.excluirSlot(idSlot)

                .then(function (resultado) {

                    if (resultado.affectedRows === 0) {

                        return res.status(404).json({
                            mensagem: "Slot não encontrado."
                        });

                    }

                    res.status(200).json({
                        mensagem: "Slot excluído com sucesso!"
                    });

                });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// GERENCIAMENTO DE PARTIDAS
// ==========================================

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


function salvarPartida(req, res) {

    var idPartida = req.params.id === undefined
        ? null
        : Number(req.params.id);

    var idCampeonato = req.body.id_campeonato;
    var numeroPartida = req.body.numero_partida;
    var mapa = req.body.mapa;
    var dataHora = req.body.data_hora;
    var paDobrado = req.body.pa_dobrado;

    if (
        (idPartida !== null && !idValido(idPartida)) ||
        !idValido(idCampeonato) ||
        !inteiroValido(numeroPartida, 1) ||
        !mapasPermitidos.includes(mapa) ||
        typeof paDobrado !== "boolean" ||
        typeof dataHora !== "string"
    ) {

        return res.status(400).json({
            mensagem: "Informe dados válidos para a partida."
        });

    }

    dataHora = dataHora.replace("T", " ");

    if (dataHora.length === 16) {
        dataHora += ":00";
    }

    if (
        !/^\d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(dataHora) ||
        !dataValida(dataHora.substring(0, 10))
    ) {

        return res.status(400).json({
            mensagem: "Data ou horário inválido."
        });

    }

    Promise.all([

        painelModel.buscarCampeonato(idCampeonato),
        painelModel.listarPartidas()

    ]).then(function (resultados) {

        if (resultados[0].length === 0) {

            return res.status(404).json({
                mensagem: "Campeonato não encontrado."
            });

        }

        var campeonato = resultados[0][0];
        var partidas = resultados[1];
        var dataPartida = dataHora.substring(0, 10);

        if (
            dataPartida < campeonato.data_inicio ||
            (
                campeonato.data_fim !== null &&
                dataPartida > campeonato.data_fim
            )
        ) {

            return res.status(400).json({
                mensagem: "A partida deve ocorrer dentro do período do campeonato."
            });

        }

        var partidaExiste = false;

        for (var i = 0; i < partidas.length; i++) {

            if (
                partidas[i].id_partida === idPartida &&
                partidas[i].id_campeonato === idCampeonato
            ) {
                partidaExiste = true;
            }

            if (
                partidas[i].id_campeonato === idCampeonato &&
                partidas[i].numero_partida === numeroPartida &&
                partidas[i].id_partida !== idPartida
            ) {

                return res.status(409).json({
                    mensagem: "Já existe uma partida com esse número."
                });

            }

        }

        if (idPartida === null) {

            if (campeonato.publicado) {

                return res.status(409).json({
                    mensagem: "Não é possível adicionar partidas a um campeonato publicado."
                });

            }

            return painelModel.cadastrarPartida(
                idCampeonato,
                numeroPartida,
                mapa,
                dataHora,
                paDobrado

            ).then(function (resultado) {

                res.status(201).json({
                    mensagem: "Partida cadastrada com sucesso!",
                    id_partida: resultado.insertId
                });

            });

        }

        if (!partidaExiste) {

            return res.status(404).json({
                mensagem: "Partida não encontrada."
            });

        }

        return painelModel.atualizarPartida(
            idPartida,
            numeroPartida,
            mapa,
            dataHora,
            paDobrado

        ).then(function () {

            res.status(200).json({
                mensagem: "Partida atualizada com sucesso!"
            });

        });

    }).catch(function (erro) {

        responderErro(res, erro);

    });

}


function excluirPartida(req, res) {

    var idPartida = Number(req.params.id);

    if (!idValido(idPartida)) {

        return res.status(400).json({
            mensagem: "Partida inválida."
        });

    }

    painelModel.buscarPartida(idPartida)

        .then(function (partidas) {

            if (partidas.length === 0) {

                return res.status(404).json({
                    mensagem: "Partida não encontrada."
                });

            }

            var partida = partidas[0];

            return Promise.all([

                painelModel.buscarCampeonato(
                    partida.id_campeonato
                ),

                painelModel.listarResultados()

            ]).then(function (resultados) {

                var campeonato = resultados[0][0];
                var registros = resultados[1];
                var outrosResultados = false;

                for (var i = 0; i < registros.length; i++) {

                    if (
                        registros[i].id_campeonato === partida.id_campeonato &&
                        registros[i].id_partida !== idPartida
                    ) {
                        outrosResultados = true;
                    }

                }

                if (
                    campeonato.publicado &&
                    !outrosResultados
                ) {

                    return res.status(409).json({
                        mensagem: "Não é possível deixar um campeonato publicado sem resultados."
                    });

                }

                return painelModel.excluirPartida(idPartida)

                    .then(function () {

                        res.status(200).json({
                            mensagem: "Partida excluída com sucesso!"
                        });

                    });

            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// RESULTADOS E PARTICIPAÇÕES
// ==========================================

function salvarResultados(req, res) {

    var idPartida = Number(req.params.id);
    var resultados = req.body.resultados;

    if (
        !idValido(idPartida) ||
        !Array.isArray(resultados) ||
        resultados.length === 0
    ) {

        return res.status(400).json({
            mensagem: "Informe pelo menos um resultado válido."
        });

    }

    painelModel.buscarPartida(idPartida)

        .then(function (partidas) {

            if (partidas.length === 0) {

                return res.status(404).json({
                    mensagem: "Partida não encontrada."
                });

            }

            var partida = partidas[0];

            return Promise.all([

                painelModel.listarSlots(),
                painelModel.listarIntegrantes(),

                painelModel.buscarPontuacaoCampeonato(
                    partida.id_campeonato
                )

            ]).then(function (dados) {

                var slots = dados[0];
                var integrantes = dados[1];
                var pontuacoes = dados[2];

                var slotsRegistrados = [];
                var colocacoesRegistradas = [];
                var posicoesConfiguradas = [];

                for (var i = 0; i < pontuacoes.length; i++) {

                    posicoesConfiguradas.push(
                        pontuacoes[i].colocacao
                    );

                }

                for (var i = 1; i <= 8; i++) {

                    if (!posicoesConfiguradas.includes(i)) {

                        return res.status(409).json({
                            mensagem: "Configure a pontuação por posição antes de registrar resultados."
                        });

                    }

                }

                for (var i = 0; i < resultados.length; i++) {

                    var resultado = resultados[i];

                    if (
                        !resultado ||
                        !idValido(resultado.id_slot_campeonato) ||
                        !inteiroValido(resultado.colocacao, 1) ||
                        resultado.colocacao > resultados.length ||
                        !Array.isArray(resultado.participacoes) ||
                        resultado.participacoes.length === 0
                    ) {

                        return res.status(400).json({
                            mensagem: "Existem resultados inválidos ou slots sem participantes."
                        });

                    }

                    if (
                        slotsRegistrados.includes(
                            resultado.id_slot_campeonato
                        ) ||
                        colocacoesRegistradas.includes(
                            resultado.colocacao
                        )
                    ) {

                        return res.status(400).json({
                            mensagem: "Existem slots ou colocações repetidas."
                        });

                    }

                    var slotExiste = false;

                    for (var j = 0; j < slots.length; j++) {

                        if (
                            slots[j].id_slot_campeonato === resultado.id_slot_campeonato &&
                            slots[j].id_campeonato === partida.id_campeonato
                        ) {
                            slotExiste = true;
                        }

                    }

                    if (!slotExiste) {

                        return res.status(400).json({
                            mensagem: "O slot não pertence ao campeonato."
                        });

                    }

                    slotsRegistrados.push(
                        resultado.id_slot_campeonato
                    );

                    colocacoesRegistradas.push(
                        resultado.colocacao
                    );

                    var vinculosRegistrados = [];

                    for (
                        var j = 0;
                        j < resultado.participacoes.length;
                        j++
                    ) {

                        var participacao =
                            resultado.participacoes[j];

                        if (
                            !participacao ||
                            !idValido(participacao.id_slot_jogador) ||
                            !inteiroValido(
                                participacao.quantidade_abates,
                                0
                            ) ||
                            vinculosRegistrados.includes(
                                participacao.id_slot_jogador
                            )
                        ) {

                            return res.status(400).json({
                                mensagem: "Existem participações ou abates inválidos."
                            });

                        }

                        var vinculoExiste = false;

                        for (
                            var k = 0;
                            k < integrantes.length;
                            k++
                        ) {

                            if (
                                integrantes[k].id_slot_jogador === participacao.id_slot_jogador &&
                                integrantes[k].id_slot_campeonato === resultado.id_slot_campeonato
                            ) {
                                vinculoExiste = true;
                            }

                        }

                        if (!vinculoExiste) {

                            return res.status(400).json({
                                mensagem: "Um dos jogadores não pertence ao slot informado."
                            });

                        }

                        vinculosRegistrados.push(
                            participacao.id_slot_jogador
                        );

                    }

                }

                return painelModel.salvarResultadosPartida(
                    idPartida,
                    partida.id_campeonato,
                    resultados

                ).then(function () {

                    res.status(200).json({
                        mensagem: "Resultados registrados com sucesso!"
                    });

                });

            });

        }).catch(function (erro) {

            responderErro(res, erro);

        });

}

// ==========================================
// PUBLICAÇÃO DE CAMPEONATOS
// ==========================================

function publicarCampeonato(req, res) {

    var idCampeonato = Number(req.params.id);

    if (!idValido(idCampeonato)) {

        return res.status(400).json({
            mensagem: "Campeonato inválido."
        });

    }

    if (req.body.confirmado !== true) {

        return res.status(400).json({
            mensagem: "Confirme a publicação do campeonato."
        });

    }

    Promise.all([

        painelModel.buscarCampeonato(idCampeonato),
        painelModel.listarSlots(),
        painelModel.listarIntegrantes(),

        painelModel.buscarPontuacaoCampeonato(
            idCampeonato
        ),

        painelModel.listarPartidas(),
        painelModel.listarResultados(),
        painelModel.listarParticipacoes(),

        painelModel.buscarClassificacaoCampeonato(
            idCampeonato
        )

    ]).then(function (dados) {

        if (dados[0].length === 0) {

            return res.status(404).json({
                mensagem: "Campeonato não encontrado."
            });

        }

        var campeonato = dados[0][0];
        var slots = dados[1];
        var integrantes = dados[2];
        var pontuacoes = dados[3];
        var partidas = dados[4];
        var resultados = dados[5];
        var participacoes = dados[6];
        var classificacao = dados[7];

        var pendencias = [];

        var hoje = new Date().toLocaleDateString("sv-SE", {
            timeZone: "America/Sao_Paulo"
        });

        // Verifica o encerramento do campeonato

        if (
            !campeonato.data_fim ||
            campeonato.data_fim > hoje ||
            campeonato.data_fim < campeonato.data_inicio
        ) {

            pendencias.push(
                "O campeonato deve estar encerrado."
            );

        }

        // Verifica slots e formações

        var limite = 1;

        if (campeonato.modalidade === "duo") {
            limite = 2;
        }

        if (campeonato.modalidade === "squad") {
            limite = 4;
        }

        var totalSlots = 0;
        var formacoesInvalidas = false;

        for (var i = 0; i < slots.length; i++) {

            if (slots[i].id_campeonato === idCampeonato) {

                totalSlots++;

                var totalIntegrantes = 0;

                for (var j = 0; j < integrantes.length; j++) {

                    if (
                        integrantes[j].id_slot_campeonato ===
                        slots[i].id_slot_campeonato
                    ) {
                        totalIntegrantes++;
                    }

                }

                if (
                    totalIntegrantes === 0 ||
                    totalIntegrantes > limite
                ) {
                    formacoesInvalidas = true;
                }

            }

        }

        if (totalSlots === 0) {
            pendencias.push("Cadastre os slots do campeonato.");
        }

        if (formacoesInvalidas) {
            pendencias.push("Existem formações inválidas.");
        }

        // Verifica a tabela de pontuação

        var posicoesConfiguradas = [];

        for (var i = 0; i < pontuacoes.length; i++) {

            posicoesConfiguradas.push(
                pontuacoes[i].colocacao
            );

        }

        for (var i = 1; i <= 8; i++) {

            if (!posicoesConfiguradas.includes(i)) {

                pendencias.push(
                    "Configure a tabela de pontuação."
                );

                break;

            }

        }

        // Verifica partidas e resultados

        var totalPartidas = 0;
        var partidasSemResultados = false;
        var resultadosInvalidos = false;
        var partidasForaPeriodo = false;

        for (var i = 0; i < partidas.length; i++) {

            if (partidas[i].id_campeonato === idCampeonato) {

                totalPartidas++;

                var dataPartida =
                    partidas[i].data_hora.substring(0, 10);

                if (
                    dataPartida < campeonato.data_inicio ||
                    dataPartida > hoje ||
                    (
                        campeonato.data_fim &&
                        dataPartida > campeonato.data_fim
                    )
                ) {
                    partidasForaPeriodo = true;
                }

                var totalResultados = 0;
                var colocacoes = [];

                for (var j = 0; j < resultados.length; j++) {

                    if (
                        resultados[j].id_partida ===
                        partidas[i].id_partida
                    ) {

                        totalResultados++;

                        colocacoes.push(
                            resultados[j].colocacao
                        );

                        var totalParticipacoes = 0;

                        for (
                            var k = 0;
                            k < participacoes.length;
                            k++
                        ) {

                            if (
                                participacoes[k].id_resultado ===
                                resultados[j].id_resultado
                            ) {
                                totalParticipacoes++;
                            }

                        }

                        if (totalParticipacoes === 0) {
                            resultadosInvalidos = true;
                        }

                    }

                }

                if (totalResultados === 0) {
                    partidasSemResultados = true;
                }

                for (var j = 1; j <= totalResultados; j++) {

                    if (!colocacoes.includes(j)) {
                        resultadosInvalidos = true;
                    }

                }

            }

        }

        if (totalPartidas === 0) {
            pendencias.push("Cadastre as partidas.");
        }

        if (partidasSemResultados) {
            pendencias.push("Existem partidas sem resultados.");
        }

        if (partidasForaPeriodo) {
            pendencias.push("Existem partidas fora do período válido.");
        }

        if (resultadosInvalidos) {
            pendencias.push("Existem resultados incompletos ou inválidos.");
        }

        if (classificacao.length === 0) {
            pendencias.push("Não existe classificação válida.");
        }

        // Impede a publicação quando existem pendências

        if (pendencias.length > 0) {

            return res.status(409).json({
                mensagem: pendencias.join(" "),
                pendencias: pendencias
            });

        }

        return painelModel.publicarCampeonato(
            idCampeonato

        ).then(function () {

            res.status(200).json({
                mensagem: "Campeonato publicado com sucesso!"
            });

        });

    }).catch(function (erro) {

        responderErro(res, erro);

    });

}

module.exports = {

    // Carregamento inicial
    carregarDados,

    // Jogadores
    salvarJogador,
    excluirJogador,

    // Campeonatos
    salvarCampeonato,
    excluirCampeonato,

    // Pontuação
    salvarPontuacao,

    // Slots
    salvarSlot,
    excluirSlot,

    // Partidas
    salvarPartida,
    excluirPartida,

    // Resultados
    salvarResultados,

    // Publicação
    publicarCampeonato

};