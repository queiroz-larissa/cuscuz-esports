
var dashboardModel = require("../models/dashboardModel");

// LISTAR CAMPEONATOS

function listarCampeonatos(req, res) {

    dashboardModel.listarCampeonatos()
        .then(function (resultado) {

            res.status(200).json(resultado);

        }).catch(function (erro) {

            console.log(erro);

            res.status(500).json({
                mensagem: "Erro ao listar campeonatos."
            });

        });
}

// BUSCAR DADOS DA DASHBOARD

function buscarRanking(req, res) {

    var idCampeonato = Number(req.params.idCampeonato);

    if (!Number.isInteger(idCampeonato) || idCampeonato <= 0) {

        return res.status(400).json({
            mensagem: "Campeonato inválido."
        });

    }

    dashboardModel.buscarCampeonato(idCampeonato)
        .then(function (campeonato) {

            if (campeonato.length == 0) {

                return res.status(404).json({
                    mensagem: "Campeonato não disponível."
                });

            }

            return Promise.all([
                dashboardModel.listarClassificacao(idCampeonato),
                dashboardModel.listarIntegrantes(idCampeonato),
                dashboardModel.listarCampeoes(idCampeonato),
                dashboardModel.listarMVPs(idCampeonato),
                dashboardModel.contarParticipantes(idCampeonato)
            ]).then(function (resultados) {

                var classificacao = resultados[0];
                var integrantes = resultados[1];
                var campeoes = resultados[2];
                var mvps = resultados[3];
                var participantes = resultados[4];

                // ASSOCIAR INTEGRANTES À CLASSIFICAÇÃO

                for (var i = 0; i < classificacao.length; i++) {

                    var equipe = classificacao[i];

                    equipe.posicao = Number(equipe.posicao);
                    equipe.wwcd = Number(equipe.wwcd);
                    equipe.pa = Number(equipe.pa);
                    equipe.pp = Number(equipe.pp);
                    equipe.pt = Number(equipe.pt);

                    equipe.integrantes = obterIntegrantes(
                        integrantes,
                        equipe.id_slot_campeonato
                    );

                }

                // ASSOCIAR INTEGRANTES AOS CAMPEÕES

                for (var i = 0; i < campeoes.length; i++) {

                    campeoes[i].pt = Number(campeoes[i].pt);

                    campeoes[i].integrantes = obterIntegrantes(
                        integrantes,
                        campeoes[i].id_slot_campeonato
                    );

                }

                // CONVERTER ABATES DOS MVPS

                for (var i = 0; i < mvps.length; i++) {

                    mvps[i].abates_reais = Number(
                        mvps[i].abates_reais
                    );

                }

                var totalParticipantes = 0;

                if (participantes.length > 0) {

                    totalParticipantes = Number(
                        participantes[0].total_participantes
                    );

                }

                res.status(200).json({
                    campeonato: campeonato[0],
                    classificacao: classificacao,
                    campeoes: campeoes,
                    mvps: mvps,
                    participantes: totalParticipantes
                });

            });

        }).catch(function (erro) {

            console.log(erro);

            res.status(500).json({
                mensagem: "Erro ao consultar o ranking."
            });

        });
}

// FUNÇÃO AUXILIAR

function obterIntegrantes(integrantes, idSlot) {

    var jogadores = [];

    for (var i = 0; i < integrantes.length; i++) {

        if (integrantes[i].id_slot_campeonato == idSlot) {

            jogadores.push({
                id_jogador: integrantes[i].id_jogador,
                nickname: integrantes[i].nickname,
                foto: integrantes[i].foto
            });

        }

    }

    return jogadores;
}

module.exports = {
    listarCampeonatos,
    buscarRanking
};
