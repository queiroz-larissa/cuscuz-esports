
var database = require("../database/config");

// LISTAR CAMPEONATOS PUBLICADOS

function listarCampeonatos() {

    var instrucaoSql = `
        SELECT id_campeonato, nome, modalidade,
               data_inicio, data_fim, publicado
        FROM campeonato
        WHERE publicado = TRUE
        ORDER BY data_fim DESC, id_campeonato DESC;
    `;

    return database.executar(instrucaoSql);
}

// BUSCAR CAMPEONATO PUBLICADO

function buscarCampeonato(idCampeonato) {

    var instrucaoSql = `
        SELECT id_campeonato, nome, modalidade,
               data_inicio, data_fim, publicado
        FROM campeonato
        WHERE id_campeonato = ?
          AND publicado = TRUE;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

// CLASSIFICAÇÃO GERAL

function listarClassificacao(idCampeonato) {

    var instrucaoSql = `
        SELECT cg.*
        FROM vw_classificacao_geral cg
        JOIN campeonato c
            ON c.id_campeonato = cg.id_campeonato
        WHERE cg.id_campeonato = ?
          AND c.publicado = TRUE
        ORDER BY cg.posicao, cg.numero_slot;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

// INTEGRANTES QUE REALMENTE PARTICIPARAM

function listarIntegrantes(idCampeonato) {

    var instrucaoSql = `
        SELECT DISTINCT
            r.id_slot_campeonato,
            j.id_jogador,
            j.nickname,
            j.foto
        FROM participacao_jogador pj
        JOIN resultado_slot_partida r
            ON r.id_resultado = pj.id_resultado
        JOIN slot_jogador sj
            ON sj.id_slot_jogador = pj.id_slot_jogador
        JOIN jogador j
            ON j.id_jogador = sj.id_jogador
        JOIN campeonato c
            ON c.id_campeonato = r.id_campeonato
        WHERE r.id_campeonato = ?
          AND c.publicado = TRUE
        ORDER BY r.id_slot_campeonato, j.nickname;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

// CAMPEÕES

function listarCampeoes(idCampeonato) {

    var instrucaoSql = `
        SELECT vc.*
        FROM vw_campeao vc
        JOIN campeonato c
            ON c.id_campeonato = vc.id_campeonato
        WHERE vc.id_campeonato = ?
          AND c.publicado = TRUE
        ORDER BY vc.numero_slot;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

// MVPS

function listarMVPs(idCampeonato) {

    var instrucaoSql = `
        SELECT vm.*
        FROM vw_mvp vm
        JOIN campeonato c
            ON c.id_campeonato = vm.id_campeonato
        WHERE vm.id_campeonato = ?
          AND c.publicado = TRUE
        ORDER BY vm.nickname;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

// TOTAL DE PARTICIPANTES

function contarParticipantes(idCampeonato) {

    var instrucaoSql = `
        SELECT vp.total_participantes
        FROM vw_participantes vp
        JOIN campeonato c
            ON c.id_campeonato = vp.id_campeonato
        WHERE vp.id_campeonato = ?
          AND c.publicado = TRUE;
    `;

    return database.executar(instrucaoSql, [idCampeonato]);
}

module.exports = {
    listarCampeonatos,
    buscarCampeonato,
    listarClassificacao,
    listarIntegrantes,
    listarCampeoes,
    listarMVPs,
    contarParticipantes
};
