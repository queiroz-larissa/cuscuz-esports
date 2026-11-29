-- =====================================================
-- DML - PROJETO INDIVIDUAL CUSCUZ ESPORTS
-- CARGA INICIAL DE DADOS
-- =====================================================

-- Campeonato baseado na 4ª edição real do Cuscuz.
-- Dados adaptados para demonstração acadêmica.
-- PP dobrado removido para atender ao regulamento atual.
-- Abates individuais, presenças não confirmadas,
-- horários e colocações desconhecidas foram simulados.

USE cuscuz_esports;

START TRANSACTION;


-- =====================================================
-- 01. JOGADORES
-- =====================================================

INSERT INTO jogador (id_jogador, nickname) VALUES
    (1,  'cZ JHAYCE'),
    (2,  'cZ ÔMANU'),
    (3,  'cZ ÁGUIA'),
    (4,  'cZ MIH'),
    (5,  'cZ KING'),
    (6,  'cZ WESLLEY'),
    (7,  'cZ AAH JORGE'),
    (8,  'cZ LOGAN'),
    (9,  'cZ'),
    (10, 'cZ PÉDRA'),
    (11, 'cZ QUEEN'),
    (12, 'cZ SPAWN'),
    (13, 'cZ ZIKA'),
    (14, 'cZ MESTRE'),
    (15, 'cZ BIEL'),
    (16, 'cZ JUNINHO'),
    (17, 'cZ HERISON'),
    (18, 'cZ HASMKIL'),
    (19, 'cZ TOMLIRA'),
    (20, 'cZ SEGREDO'),
    (21, 'cZ BARBER'),
    (22, 'cZ HMRKILL'),
    (23, 'cZ CRIS'),
    (24, 'cZ EURO'),
    (25, 'cZ NEGAN'),
    (26, 'cZ ANÔNIMO'),
    (27, 'cZ LEITE'),
    (28, 'cZ NATY'),
    (29, 'cZ JUBILEU'),
    (30, 'cZ LARÁPIO'),
    (31, 'cZ AYU'),
    (32, 'cZ TIMAO'),
    (33, 'cZ MAICON'),
    (34, 'cZ BEREANO'),
    (35, 'cZ KYLLER'),
    (36, 'cZ SE7EH'),
    (37, 'cZ 90FPS'),
    (38, 'cZ SOUZA'),
    (39, 'cZ RAY'),
    (40, 'cZ HUNTER'),
    (41, 'cZ PIKINOSHI');


-- =====================================================
-- 02. CAMPEONATO
-- =====================================================

INSERT INTO campeonato (
    id_campeonato,
    nome,
    data_inicio,
    data_fim,
    modalidade,
    publicado
) VALUES (
    1,
    '4º Camp do Cuscuz - Demonstração',
    '2026-05-02',
    '2026-05-02',
    'duo',
    FALSE
);


-- =====================================================
-- 03. SLOTS DO CAMPEONATO
-- =====================================================

INSERT INTO slot_campeonato (
    id_slot_campeonato,
    id_campeonato,
    numero_slot
) VALUES
    (2,  1, 2),
    (3,  1, 3),
    (4,  1, 4),
    (5,  1, 5),
    (6,  1, 6),
    (7,  1, 7),
    (8,  1, 8),
    (9,  1, 9),
    (10, 1, 10),
    (11, 1, 11),
    (12, 1, 12),
    (13, 1, 13),
    (14, 1, 14),
    (15, 1, 15),
    (16, 1, 16),
    (17, 1, 17),
    (18, 1, 18),
    (19, 1, 19),
    (20, 1, 20),
    (21, 1, 21);


-- =====================================================
-- 04. INTEGRANTES DOS SLOTS
-- =====================================================

-- Jogadores ausentes permanecem vinculados aos slots.
-- LARÁPIO foi substituído por PIKINOSHI.

INSERT INTO slot_jogador (
    id_slot_campeonato,
    id_campeonato,
    id_jogador
) VALUES
    (2,  1, 1),
    (2,  1, 2),

    (3,  1, 3),
    (3,  1, 4),

    (4,  1, 5),
    (4,  1, 6),

    (5,  1, 7),
    (5,  1, 8),

    (6,  1, 9),
    (6,  1, 10),

    (7,  1, 11),
    (7,  1, 12),

    (8,  1, 13),
    (8,  1, 14),

    (9,  1, 15),
    (9,  1, 16),

    (10, 1, 17),
    (10, 1, 18),

    (11, 1, 19),
    (11, 1, 20),

    (12, 1, 21),
    (12, 1, 22),

    (13, 1, 23),
    (13, 1, 24),

    (14, 1, 25),
    (14, 1, 26),

    (15, 1, 27),
    (15, 1, 28),

    (16, 1, 29),
    (16, 1, 41),

    (17, 1, 31),
    (17, 1, 32),

    (18, 1, 33),
    (18, 1, 34),

    (19, 1, 35),
    (19, 1, 36),

    (20, 1, 37),
    (20, 1, 38),

    (21, 1, 39),
    (21, 1, 40);


-- =====================================================
-- 05. PONTUAÇÃO POR POSIÇÃO
-- =====================================================

INSERT INTO pontuacao_posicao (
    id_campeonato,
    colocacao,
    pontos
) VALUES
    (1, 1, 10),
    (1, 2, 6),
    (1, 3, 5),
    (1, 4, 4),
    (1, 5, 3),
    (1, 6, 2),
    (1, 7, 0),
    (1, 8, 0);


-- =====================================================
-- 06. PARTIDAS
-- =====================================================

-- Horários da segunda e terceira quedas estimados.
-- Somente a terceira queda possui PA dobrado.

INSERT INTO partida (
    id_partida,
    id_campeonato,
    numero_partida,
    mapa,
    data_hora,
    pa_dobrado
) VALUES
    (1, 1, 1, 'Karakin', '2026-05-02 21:00:00', FALSE),
    (2, 1, 2, 'Vikendi', '2026-05-02 21:30:00', FALSE),
    (3, 1, 3, 'Sanhok',  '2026-05-02 22:00:00', TRUE);


-- =====================================================
-- 07. RESULTADOS DOS SLOTS POR PARTIDA
-- =====================================================

-- As seis primeiras colocações foram recuperadas
-- através da pontuação por posição.
-- As colocações sem PP foram simuladas.
-- Slot 20 considerado ausente nas três quedas.


-- 07.1 PRIMEIRA QUEDA - KARAKIN

INSERT INTO resultado_slot_partida (
    id_partida,
    id_slot_campeonato,
    id_campeonato,
    colocacao
) VALUES
    (1, 4,  1, 1),
    (1, 21, 1, 2),
    (1, 15, 1, 3),
    (1, 17, 1, 4),
    (1, 14, 1, 5),
    (1, 8,  1, 6),
    (1, 2,  1, 7),
    (1, 3,  1, 8),
    (1, 5,  1, 9),
    (1, 6,  1, 10),
    (1, 7,  1, 11),
    (1, 9,  1, 12),
    (1, 10, 1, 13),
    (1, 11, 1, 14),
    (1, 12, 1, 15),
    (1, 13, 1, 16),
    (1, 16, 1, 17),
    (1, 18, 1, 18),
    (1, 19, 1, 19);


-- 07.2 SEGUNDA QUEDA - VIKENDI

INSERT INTO resultado_slot_partida (
    id_partida,
    id_slot_campeonato,
    id_campeonato,
    colocacao
) VALUES
    (2, 4,  1, 1),
    (2, 10, 1, 2),
    (2, 2,  1, 3),
    (2, 17, 1, 4),
    (2, 9,  1, 5),
    (2, 14, 1, 6),
    (2, 3,  1, 7),
    (2, 5,  1, 8),
    (2, 6,  1, 9),
    (2, 7,  1, 10),
    (2, 8,  1, 11),
    (2, 11, 1, 12),
    (2, 12, 1, 13),
    (2, 13, 1, 14),
    (2, 15, 1, 15),
    (2, 16, 1, 16),
    (2, 18, 1, 17),
    (2, 19, 1, 18),
    (2, 21, 1, 19);


-- 07.3 TERCEIRA QUEDA - SANHOK

INSERT INTO resultado_slot_partida (
    id_partida,
    id_slot_campeonato,
    id_campeonato,
    colocacao
) VALUES
    (3, 14, 1, 1),
    (3, 21, 1, 2),
    (3, 4,  1, 3),
    (3, 3,  1, 4),
    (3, 8,  1, 5),
    (3, 11, 1, 6),
    (3, 2,  1, 7),
    (3, 5,  1, 8),
    (3, 6,  1, 9),
    (3, 7,  1, 10),
    (3, 9,  1, 11),
    (3, 10, 1, 12),
    (3, 12, 1, 13),
    (3, 13, 1, 14),
    (3, 15, 1, 15),
    (3, 16, 1, 16),
    (3, 17, 1, 17),
    (3, 18, 1, 18),
    (3, 19, 1, 19);


-- =====================================================
-- 08. ABATES REAIS DAS EQUIPES
-- =====================================================

-- Tabela temporária utilizada exclusivamente
-- para auxiliar a carga inicial dos dados.
-- Não altera a modelagem definitiva do projeto.

CREATE TEMPORARY TABLE carga_abates (
    id_slot_campeonato INT PRIMARY KEY,
    abates_queda_1 INT NOT NULL,
    abates_queda_2 INT NOT NULL,
    abates_queda_3 INT NOT NULL
);

-- Na terceira queda, os valores originais de PA
-- foram divididos por dois para recuperar os abates.

INSERT INTO carga_abates VALUES
    (2,  2,  3, 1),
    (3,  0,  0, 4),
    (4,  5, 11, 5),
    (5,  0,  3, 2),
    (6,  2,  0, 0),
    (7,  2,  0, 1),
    (8,  4,  1, 3),
    (9,  2,  2, 2),
    (10, 0,  0, 0),
    (11, 0,  0, 3),
    (12, 1,  0, 2),
    (13, 0,  0, 0),
    (14, 1,  7, 5),
    (15, 1,  0, 0),
    (16, 0,  0, 0),
    (17, 1,  0, 0),
    (18, 0,  0, 2),
    (19, 1,  3, 0),
    (21, 5,  1, 3);


-- =====================================================
-- 09. PARTICIPAÇÕES E ABATES INDIVIDUAIS
-- =====================================================

-- Distribuição individual simulada.
-- Duplas: divisão dos abates entre os dois integrantes.
-- Formação individual: todos os abates para o presente.
--
-- Jogadores ausentes:
-- 11 = QUEEN
-- 17 = HERISON
-- 20 = SEGREDO
-- 23 = CRIS
-- 38 = SOUZA
--
-- 37 = 90FPS (ausência assumida para demonstração).

INSERT INTO participacao_jogador (
    id_resultado,
    id_slot_campeonato,
    id_slot_jogador,
    quantidade_abates
)
SELECT
    r.id_resultado,
    r.id_slot_campeonato,
    sj.id_slot_jogador,

    CASE
        WHEN equipe.total_integrantes = 1
            THEN
                CASE r.id_partida
                    WHEN 1 THEN ca.abates_queda_1
                    WHEN 2 THEN ca.abates_queda_2
                    WHEN 3 THEN ca.abates_queda_3
                END

        WHEN sj.id_jogador = equipe.primeiro_jogador
            THEN
                CEIL(
                    CASE r.id_partida
                        WHEN 1 THEN ca.abates_queda_1
                        WHEN 2 THEN ca.abates_queda_2
                        WHEN 3 THEN ca.abates_queda_3
                    END / 2
                )

        ELSE
            FLOOR(
                CASE r.id_partida
                    WHEN 1 THEN ca.abates_queda_1
                    WHEN 2 THEN ca.abates_queda_2
                    WHEN 3 THEN ca.abates_queda_3
                END / 2
            )
    END

FROM resultado_slot_partida r

JOIN carga_abates ca
    ON ca.id_slot_campeonato = r.id_slot_campeonato

JOIN slot_jogador sj
    ON sj.id_slot_campeonato = r.id_slot_campeonato

JOIN (
    SELECT
        id_slot_campeonato,
        COUNT(*) AS total_integrantes,
        MIN(id_jogador) AS primeiro_jogador
    FROM slot_jogador
    WHERE id_campeonato = 1
        AND id_jogador NOT IN (11, 17, 20, 23, 37, 38)
    GROUP BY id_slot_campeonato
) equipe
    ON equipe.id_slot_campeonato = r.id_slot_campeonato

WHERE r.id_campeonato = 1
    AND sj.id_jogador NOT IN (11, 17, 20, 23, 37, 38);


-- Remoção da tabela auxiliar temporária.

DROP TEMPORARY TABLE carga_abates;


-- =====================================================
-- FIM DA CARGA INICIAL
-- =====================================================

COMMIT;