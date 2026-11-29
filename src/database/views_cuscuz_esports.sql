-- =====================================================
-- VIEWS - PROJETO INDIVIDUAL CUSCUZ ESPORTS
-- Indicadores e classificação dos campeonatos
-- =====================================================

USE cuscuz_esports;


-- =====================================================
-- 01. RESULTADOS POR PARTIDA
-- =====================================================

CREATE OR REPLACE VIEW vw_resultado_partida AS

SELECT
    r.id_resultado,
    r.id_campeonato,
    r.id_slot_campeonato,
    p.id_partida,
    p.numero_partida,
    p.mapa,
    p.pa_dobrado,
    r.colocacao,

    COALESCE(abates.total_abates, 0) AS abates_reais,

    COALESCE(abates.total_abates, 0) *
        CASE
            WHEN p.pa_dobrado = TRUE THEN 2
            ELSE 1
        END AS pa,

    CASE
        WHEN r.colocacao >= 9 THEN 0
        ELSE pp.pontos
    END AS pp,

    (
        COALESCE(abates.total_abates, 0) *
        CASE
            WHEN p.pa_dobrado = TRUE THEN 2
            ELSE 1
        END
    ) +
    CASE
        WHEN r.colocacao >= 9 THEN 0
        ELSE pp.pontos
    END AS pt,

    CASE
        WHEN r.colocacao = 1 THEN 1
        ELSE 0
    END AS wwcd

FROM resultado_slot_partida r

JOIN partida p
    ON p.id_partida = r.id_partida

LEFT JOIN (
    SELECT
        id_resultado,
        SUM(quantidade_abates) AS total_abates
    FROM participacao_jogador
    GROUP BY id_resultado
) abates
    ON abates.id_resultado = r.id_resultado

LEFT JOIN pontuacao_posicao pp
    ON pp.id_campeonato = r.id_campeonato
    AND pp.colocacao = r.colocacao;


-- =====================================================
-- 02. RESULTADOS ACUMULADOS POR CAMPEONATO
-- =====================================================

CREATE OR REPLACE VIEW vw_resultado_campeonato AS

SELECT
    r.id_campeonato,
    r.id_slot_campeonato,
    s.numero_slot,

    COUNT(*) AS partidas_disputadas,

    SUM(r.abates_reais) AS abates_reais,

    SUM(r.wwcd) AS wwcd,

    SUM(r.pa) AS pa,

    SUM(r.pp) AS pp,

    SUM(r.pt) AS pt,

    MAX(
        CASE
            WHEN r.numero_partida = ultima.ultima_partida
                THEN r.colocacao
            ELSE NULL
        END
    ) AS ultima_colocacao

FROM vw_resultado_partida r

JOIN slot_campeonato s
    ON s.id_slot_campeonato = r.id_slot_campeonato

JOIN (
    SELECT
        id_campeonato,
        MAX(numero_partida) AS ultima_partida
    FROM partida
    GROUP BY id_campeonato
) ultima
    ON ultima.id_campeonato = r.id_campeonato

GROUP BY
    r.id_campeonato,
    r.id_slot_campeonato,
    s.numero_slot

HAVING COUNT(r.pp) = COUNT(*);


-- =====================================================
-- 03. CLASSIFICAÇÃO GERAL
-- =====================================================

CREATE OR REPLACE VIEW vw_classificacao_geral AS

SELECT
    id_campeonato,
    id_slot_campeonato,
    numero_slot,
    partidas_disputadas,
    abates_reais,
    wwcd,
    pa,
    pp,
    pt,
    ultima_colocacao,

    DENSE_RANK() OVER (
        PARTITION BY id_campeonato
        ORDER BY
            pt DESC,
            wwcd DESC,
            abates_reais DESC,
            (ultima_colocacao IS NULL) ASC,
            ultima_colocacao ASC
    ) AS posicao

FROM vw_resultado_campeonato;


-- =====================================================
-- 04. CAMPEÕES E CO-CAMPEÕES
-- =====================================================

CREATE OR REPLACE VIEW vw_campeao AS

SELECT
    id_campeonato,
    id_slot_campeonato,
    numero_slot,
    posicao,
    wwcd,
    abates_reais,
    pa,
    pp,
    pt

FROM vw_classificacao_geral

WHERE posicao = 1;


-- =====================================================
-- 05. MVPs E CO-MVPs
-- =====================================================

CREATE OR REPLACE VIEW vw_mvp AS

WITH desempenho_jogador AS (

    SELECT
        r.id_campeonato,
        sj.id_slot_campeonato,
        j.id_jogador,
        j.nickname,
        j.foto,

        SUM(pj.quantidade_abates) AS abates_reais,

        rc.pp AS pp_slot

    FROM participacao_jogador pj

    JOIN resultado_slot_partida r
        ON r.id_resultado = pj.id_resultado

    JOIN slot_jogador sj
        ON sj.id_slot_jogador = pj.id_slot_jogador

    JOIN jogador j
        ON j.id_jogador = sj.id_jogador

    JOIN vw_resultado_campeonato rc
        ON rc.id_slot_campeonato = sj.id_slot_campeonato
        AND rc.id_campeonato = r.id_campeonato

    GROUP BY
        r.id_campeonato,
        sj.id_slot_campeonato,
        j.id_jogador,
        j.nickname,
        j.foto,
        rc.pp

),

classificacao_mvp AS (

    SELECT
        desempenho_jogador.*,

        DENSE_RANK() OVER (
            PARTITION BY id_campeonato
            ORDER BY
                abates_reais DESC,
                pp_slot DESC
        ) AS posicao_mvp

    FROM desempenho_jogador

)

SELECT
    id_campeonato,
    id_slot_campeonato,
    id_jogador,
    nickname,
    foto,
    abates_reais,
    pp_slot

FROM classificacao_mvp

WHERE posicao_mvp = 1;


-- =====================================================
-- 06. PARTICIPANTES ÚNICOS
-- =====================================================

CREATE OR REPLACE VIEW vw_participantes AS

SELECT
    c.id_campeonato,

    COUNT(DISTINCT sj.id_jogador) AS total_participantes

FROM campeonato c

LEFT JOIN resultado_slot_partida r
    ON r.id_campeonato = c.id_campeonato

LEFT JOIN participacao_jogador pj
    ON pj.id_resultado = r.id_resultado

LEFT JOIN slot_jogador sj
    ON sj.id_slot_jogador = pj.id_slot_jogador

GROUP BY c.id_campeonato;