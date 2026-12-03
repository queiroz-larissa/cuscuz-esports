var database = require("../database/config");

// ==========================================
// CONSULTA DOS DADOS DO PAINEL
// ==========================================

function listarJogadores() {
    return database.executar(
        "SELECT * FROM jogador ORDER BY nickname"
    );
}

function listarCampeonatos() {
    return database.executar(
        "SELECT * FROM campeonato ORDER BY data_inicio DESC"
    );
}

function listarSlots() {
    return database.executar(
        "SELECT * FROM slot_campeonato ORDER BY numero_slot"
    );
}

function listarIntegrantes() {
    return database.executar(
        "SELECT * FROM slot_jogador"
    );
}

function listarPontuacoes() {
    return database.executar(
        "SELECT * FROM pontuacao_posicao ORDER BY colocacao"
    );
}

function listarPartidas() {
    return database.executar(
        "SELECT * FROM partida ORDER BY numero_partida"
    );
}

function listarResultados() {
    return database.executar(
        "SELECT * FROM resultado_slot_partida"
    );
}

function listarParticipacoes() {
    return database.executar(
        "SELECT * FROM participacao_jogador"
    );
}

// ==========================================
// CRUD DE JOGADORES
// ==========================================

function cadastrarJogador(nome, nickname, pubgId, foto) {

    var instrucaoSql = `
        INSERT INTO jogador
            (nome, nickname, pubg_id, foto)
        VALUES (?, ?, ?, ?);
    `;

    return database.executar(
        instrucaoSql,
        [nome, nickname, pubgId, foto]
    );
}

function atualizarJogador(id, nome, nickname, pubgId, foto) {

    var instrucaoSql = `
        UPDATE jogador
        SET nome = ?,
            nickname = ?,
            pubg_id = ?,
            foto = ?
        WHERE id_jogador = ?;
    `;

    return database.executar(
        instrucaoSql,
        [nome, nickname, pubgId, foto, id]
    );
}

function excluirJogador(id) {

    var instrucaoSql = `
        DELETE FROM jogador
        WHERE id_jogador = ?;
    `;

    return database.executar(instrucaoSql, [id]);
}

function buscarJogador(id) {

    var instrucaoSql = `
        SELECT *
        FROM jogador
        WHERE id_jogador = ?;
    `;

    return database.executar(instrucaoSql, [id]);
}

function verificarVinculosJogador(id) {

    var instrucaoSql = `
        SELECT COUNT(*) AS total
        FROM slot_jogador
        WHERE id_jogador = ?;
    `;

    return database.executar(instrucaoSql, [id]);
}

// ==========================================
// CRUD DE CAMPEONATOS
// ==========================================

function buscarCampeonato(id) {

    return database.executar(
        "SELECT * FROM campeonato WHERE id_campeonato = ?",
        [id]
    );

}

function cadastrarCampeonato(nome, modalidade, dataInicio, dataFim) {

    var instrucaoSql = `
        INSERT INTO campeonato
            (nome, modalidade, data_inicio, data_fim)
        VALUES (?, ?, ?, ?);
    `;

    return database.executar(
        instrucaoSql,
        [nome, modalidade, dataInicio, dataFim]
    );

}

function atualizarCampeonato(id, nome, modalidade, dataInicio, dataFim) {

    var instrucaoSql = `
        UPDATE campeonato
        SET nome = ?,
            modalidade = ?,
            data_inicio = ?,
            data_fim = ?
        WHERE id_campeonato = ?;
    `;

    return database.executar(
        instrucaoSql,
        [nome, modalidade, dataInicio, dataFim, id]
    );

}

function verificarVinculosCampeonato(id) {

    var instrucaoSql = `
        SELECT
            (SELECT COUNT(*)
             FROM slot_campeonato
             WHERE id_campeonato = ?) AS total_slots,

            (SELECT COUNT(*)
             FROM partida
             WHERE id_campeonato = ?) AS total_partidas;
    `;

    return database.executar(instrucaoSql, [id, id]);

}

function excluirCampeonato(id) {

    return database.executarTransacao(function (conexao) {

        return conexao.query(
            "DELETE FROM pontuacao_posicao WHERE id_campeonato = ?",
            [id]

        ).then(function () {

            return conexao.query(
                "DELETE FROM campeonato WHERE id_campeonato = ?",
                [id]
            );

        }).then(function (resultado) {

            return resultado[0];

        });

    });

}


// ==========================================
// PONTUAÇÃO POR POSIÇÃO
// ==========================================

function buscarPontuacaoCampeonato(idCampeonato) {

    var instrucaoSql = `
        SELECT *
        FROM pontuacao_posicao
        WHERE id_campeonato = ?
        ORDER BY colocacao;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);

}

function salvarPontuacaoCampeonato(idCampeonato, pontuacoes) {

    return database.executarTransacao(function (conexao) {

        var operacoes = Promise.resolve();

        for (var i = 0; i < pontuacoes.length; i++) {

            operacoes = adicionarOperacaoPontuacao(
                operacoes,
                conexao,
                idCampeonato,
                pontuacoes[i]
            );

        }

        return operacoes;

    });

}

function adicionarOperacaoPontuacao(
    operacoes,
    conexao,
    idCampeonato,
    pontuacao
) {

    return operacoes.then(function () {

        var instrucaoSql = `
            INSERT INTO pontuacao_posicao
                (id_campeonato, colocacao, pontos)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE pontos = ?;
        `;

        return conexao.query(
            instrucaoSql,
            [
                idCampeonato,
                pontuacao.colocacao,
                pontuacao.pontos,
                pontuacao.pontos
            ]
        );

    });

}

// ==========================================
// CRUD DE SLOTS E INTEGRANTES
// ==========================================

function buscarSlot(id) {

    return database.executar(
        "SELECT * FROM slot_campeonato WHERE id_slot_campeonato = ?",
        [id]
    );

}

function buscarIntegrantesSlot(idSlot) {

    return database.executar(
        "SELECT * FROM slot_jogador WHERE id_slot_campeonato = ?",
        [idSlot]
    );

}

function verificarResultadosSlot(idSlot) {

    return database.executar(
        `SELECT COUNT(*) AS total
         FROM resultado_slot_partida
         WHERE id_slot_campeonato = ?`,
        [idSlot]
    );

}

function cadastrarSlot(idCampeonato, numeroSlot, integrantes) {

    return database.executarTransacao(function (conexao) {

        return conexao.query(
            `INSERT INTO slot_campeonato
                (id_campeonato, numero_slot)
             VALUES (?, ?)`,
            [idCampeonato, numeroSlot]

        ).then(function (resultado) {

            var idSlot = resultado[0].insertId;

            return inserirIntegrantesSlot(
                conexao,
                idSlot,
                idCampeonato,
                integrantes

            ).then(function () {

                return { id_slot_campeonato: idSlot };

            });

        });

    });

}

function inserirIntegrantesSlot(
    conexao,
    idSlot,
    idCampeonato,
    integrantes
) {

    var operacoes = Promise.resolve();

    for (var i = 0; i < integrantes.length; i++) {

        operacoes = adicionarIntegranteSlot(
            operacoes,
            conexao,
            idSlot,
            idCampeonato,
            integrantes[i]
        );

    }

    return operacoes;

}

function adicionarIntegranteSlot(
    operacoes,
    conexao,
    idSlot,
    idCampeonato,
    idJogador
) {

    return operacoes.then(function () {

        return conexao.query(
            `INSERT INTO slot_jogador
                (id_slot_campeonato, id_campeonato, id_jogador)
             VALUES (?, ?, ?)`,
            [idSlot, idCampeonato, idJogador]
        );

    });

}

function atualizarSlot(
    idSlot,
    idCampeonato,
    numeroSlot,
    integrantes
) {

    return database.executarTransacao(function (conexao) {

        return conexao.query(
            `SELECT id_slot_campeonato
             FROM slot_campeonato
             WHERE id_slot_campeonato = ?
               AND id_campeonato = ?
             FOR UPDATE`,
            [idSlot, idCampeonato]

        ).then(function (resultado) {

            if (resultado[0].length === 0) {
                throw new Error("Slot não encontrado.");
            }

            return conexao.query(
                `SELECT id_jogador
                 FROM slot_jogador
                 WHERE id_slot_campeonato = ?`,
                [idSlot]
            );

        }).then(function (resultado) {

            var integrantesAtuais = resultado[0];

            var formacaoIgual =
                integrantesAtuais.length === integrantes.length;

            for (var i = 0; i < integrantesAtuais.length; i++) {

                if (!integrantes.includes(
                    integrantesAtuais[i].id_jogador
                )) {
                    formacaoIgual = false;
                }

            }

            return conexao.query(
                `UPDATE slot_campeonato
                 SET numero_slot = ?
                 WHERE id_slot_campeonato = ?
                   AND id_campeonato = ?`,
                [numeroSlot, idSlot, idCampeonato]

            ).then(function () {

                // Preserva os vínculos quando a formação não muda
                if (formacaoIgual) {
                    return;
                }

                return conexao.query(
                    `SELECT COUNT(*) AS total
                     FROM resultado_slot_partida
                     WHERE id_slot_campeonato = ?`,
                    [idSlot]

                ).then(function (resultado) {

                    if (Number(resultado[0][0].total) > 0) {

                        throw new Error(
                            "Não é possível alterar integrantes de um slot com resultados."
                        );

                    }

                    return conexao.query(
                        `DELETE FROM slot_jogador
                         WHERE id_slot_campeonato = ?`,
                        [idSlot]
                    );

                }).then(function () {

                    return inserirIntegrantesSlot(
                        conexao,
                        idSlot,
                        idCampeonato,
                        integrantes
                    );

                });

            });

        });

    });

}

function excluirSlot(idSlot) {

    return database.executarTransacao(function (conexao) {

        return conexao.query(
            `DELETE FROM slot_jogador
             WHERE id_slot_campeonato = ?`,
            [idSlot]

        ).then(function () {

            return conexao.query(
                `DELETE FROM slot_campeonato
                 WHERE id_slot_campeonato = ?`,
                [idSlot]
            );

        }).then(function (resultado) {

            return resultado[0];

        });

    });

}

// ==========================================
// CRUD DE PARTIDAS
// ==========================================

function buscarPartida(idPartida) {

    return database.executar(
        "SELECT * FROM partida WHERE id_partida = ?",
        [idPartida]
    );

}

function cadastrarPartida(
    idCampeonato,
    numeroPartida,
    mapa,
    dataHora,
    paDobrado
) {

    var instrucaoSql = `
        INSERT INTO partida
            (id_campeonato, numero_partida, mapa, data_hora, pa_dobrado)
        VALUES (?, ?, ?, ?, ?);
    `;

    return database.executar(
        instrucaoSql,
        [idCampeonato, numeroPartida, mapa, dataHora, paDobrado]
    );

}

function atualizarPartida(
    idPartida,
    numeroPartida,
    mapa,
    dataHora,
    paDobrado
) {

    var instrucaoSql = `
        UPDATE partida
        SET numero_partida = ?,
            mapa = ?,
            data_hora = ?,
            pa_dobrado = ?
        WHERE id_partida = ?;
    `;

    return database.executar(
        instrucaoSql,
        [numeroPartida, mapa, dataHora, paDobrado, idPartida]
    );

}

function verificarResultadosPartida(idPartida) {

    return database.executar(
        `SELECT COUNT(*) AS total
         FROM resultado_slot_partida
         WHERE id_partida = ?`,
        [idPartida]
    );

}

function removerResultadosPartida(conexao, idPartida) {

    return conexao.query(
        `DELETE pj
         FROM participacao_jogador pj
         JOIN resultado_slot_partida r
             ON r.id_resultado = pj.id_resultado
         WHERE r.id_partida = ?`,
        [idPartida]

    ).then(function () {

        return conexao.query(
            `DELETE FROM resultado_slot_partida
             WHERE id_partida = ?`,
            [idPartida]
        );

    });

}

function excluirPartida(idPartida) {

    return database.executarTransacao(function (conexao) {

        return removerResultadosPartida(
            conexao,
            idPartida

        ).then(function () {

            return conexao.query(
                "DELETE FROM partida WHERE id_partida = ?",
                [idPartida]
            );

        }).then(function (resultado) {

            return resultado[0];

        });

    });

}

// ==========================================
// RESULTADOS E PARTICIPAÇÕES
// ==========================================

function salvarResultadosPartida(
    idPartida,
    idCampeonato,
    resultados
) {

    return database.executarTransacao(function (conexao) {

        return conexao.query(
            `SELECT id_partida
             FROM partida
             WHERE id_partida = ?
               AND id_campeonato = ?
             FOR UPDATE`,
            [idPartida, idCampeonato]

        ).then(function (consulta) {

            if (consulta[0].length === 0) {
                throw new Error("Partida não encontrada.");
            }

            return removerResultadosPartida(
                conexao,
                idPartida
            );

        }).then(function () {

            var operacoes = Promise.resolve();

            for (var i = 0; i < resultados.length; i++) {

                operacoes = adicionarResultadoPartida(
                    operacoes,
                    conexao,
                    idPartida,
                    idCampeonato,
                    resultados[i]
                );

            }

            return operacoes;

        });

    });

}

function adicionarResultadoPartida(
    operacoes,
    conexao,
    idPartida,
    idCampeonato,
    resultadoSlot
) {

    return operacoes.then(function () {

        var instrucaoSql = `
            INSERT INTO resultado_slot_partida
                (
                    id_partida,
                    id_slot_campeonato,
                    id_campeonato,
                    colocacao
                )
            VALUES (?, ?, ?, ?);
        `;

        return conexao.query(
            instrucaoSql,
            [
                idPartida,
                resultadoSlot.id_slot_campeonato,
                idCampeonato,
                resultadoSlot.colocacao
            ]

        ).then(function (resultado) {

            var idResultado = resultado[0].insertId;

            return inserirParticipacoes(
                conexao,
                idResultado,
                resultadoSlot.id_slot_campeonato,
                resultadoSlot.participacoes
            );

        });

    });

}

function inserirParticipacoes(
    conexao,
    idResultado,
    idSlot,
    participacoes
) {

    var operacoes = Promise.resolve();

    for (var i = 0; i < participacoes.length; i++) {

        operacoes = adicionarParticipacao(
            operacoes,
            conexao,
            idResultado,
            idSlot,
            participacoes[i]
        );

    }

    return operacoes;

}

function adicionarParticipacao(
    operacoes,
    conexao,
    idResultado,
    idSlot,
    participacao
) {

    return operacoes.then(function () {

        var instrucaoSql = `
            INSERT INTO participacao_jogador
                (
                    id_resultado,
                    id_slot_campeonato,
                    id_slot_jogador,
                    quantidade_abates
                )
            VALUES (?, ?, ?, ?);
        `;

        return conexao.query(
            instrucaoSql,
            [
                idResultado,
                idSlot,
                participacao.id_slot_jogador,
                participacao.quantidade_abates
            ]
        );

    });

}

// ==========================================
// PUBLICAÇÃO E CONSULTA DA CLASSIFICAÇÃO
// ==========================================

function publicarCampeonato(idCampeonato) {

    var instrucaoSql = `
        UPDATE campeonato
        SET publicado = TRUE
        WHERE id_campeonato = ?;
    `;

    return database.executar(
        instrucaoSql,
        [idCampeonato]
    );

}

function buscarClassificacaoCampeonato(idCampeonato) {

    var instrucaoSql = `
        SELECT *
        FROM vw_classificacao_geral
        WHERE id_campeonato = ?
        ORDER BY posicao, numero_slot;
    `;

    return database.executar(
        instrucaoSql,
        [idCampeonato]
    );

}

function buscarCampeoesCampeonato(idCampeonato) {

    return database.executar(
        `SELECT *
         FROM vw_campeao
         WHERE id_campeonato = ?
         ORDER BY numero_slot`,
        [idCampeonato]
    );

}

function buscarMVPsCampeonato(idCampeonato) {

    return database.executar(
        `SELECT *
         FROM vw_mvp
         WHERE id_campeonato = ?
         ORDER BY nickname`,
        [idCampeonato]
    );

}

function buscarParticipantesCampeonato(idCampeonato) {

    return database.executar(
        `SELECT *
         FROM vw_participantes
         WHERE id_campeonato = ?`,
        [idCampeonato]
    );

}

module.exports = {

    // Consultas gerais
    listarJogadores,
    listarCampeonatos,
    listarSlots,
    listarIntegrantes,
    listarPontuacoes,
    listarPartidas,
    listarResultados,
    listarParticipacoes,

    // Jogadores
    cadastrarJogador,
    atualizarJogador,
    excluirJogador,
    buscarJogador,
    verificarVinculosJogador,

    // Campeonatos
    buscarCampeonato,
    cadastrarCampeonato,
    atualizarCampeonato,
    verificarVinculosCampeonato,
    excluirCampeonato,

    // Pontuação por posição
    buscarPontuacaoCampeonato,
    salvarPontuacaoCampeonato,

    // Slots e integrantes
    buscarSlot,
    buscarIntegrantesSlot,
    verificarResultadosSlot,
    cadastrarSlot,
    atualizarSlot,
    excluirSlot,

    // Partidas
    buscarPartida,
    cadastrarPartida,
    atualizarPartida,
    verificarResultadosPartida,
    excluirPartida,

    // Resultados e participações
    salvarResultadosPartida,

    // Publicação e classificação
    publicarCampeonato,
    buscarClassificacaoCampeonato,
    buscarCampeoesCampeonato,
    buscarMVPsCampeonato,
    buscarParticipantesCampeonato

};