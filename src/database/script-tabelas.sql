-- MODELAGEM DE DADOS PROJETO INDIVIDUAL CUSCUZ ESPORTS

CREATE DATABASE cuscuz_esports;
USE cuscuz_esports;


-- 1. USUARIO (Armazena as contas dos administradores)
CREATE TABLE usuario (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL
);

-- 2. CAMPEONATO (Armazena os campeonatos realizados)
CREATE TABLE campeonato (
    id_campeonato INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    data_inicio DATE NOT NULL,
    data_fim DATE,
    modalidade ENUM('solo', 'duo', 'squad') NOT NULL,
    publicado BOOLEAN NOT NULL DEFAULT FALSE
);


-- 3. JOGADOR (Armazena os jogadores da comunidade)
CREATE TABLE jogador (
    id_jogador INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100),
    nickname VARCHAR(20) NOT NULL,
    pubg_id VARCHAR(20) UNIQUE,
    foto VARCHAR(255)
);

-- 4. SLOT_CAMPEONATO (Representa cada SLOT de um campeonato)
CREATE TABLE slot_campeonato (
    id_slot_campeonato INT PRIMARY KEY AUTO_INCREMENT,
    id_campeonato INT NOT NULL,
    numero_slot INT NOT NULL,

    UNIQUE (id_campeonato, numero_slot),
    UNIQUE (id_slot_campeonato, id_campeonato),

    CONSTRAINT chk_numero_slot
        CHECK (numero_slot >= 2),

    FOREIGN KEY (id_campeonato)
        REFERENCES campeonato (id_campeonato)
);


-- 5. SLOT_JOGADOR (Registra os integrantes de cada SLOT)
CREATE TABLE slot_jogador (
    id_slot_jogador INT PRIMARY KEY AUTO_INCREMENT,
    id_slot_campeonato INT NOT NULL,
    id_campeonato INT NOT NULL,
    id_jogador INT NOT NULL,

    UNIQUE (id_campeonato, id_jogador),
    UNIQUE (id_slot_jogador, id_slot_campeonato),

    FOREIGN KEY (id_slot_campeonato, id_campeonato)
        REFERENCES slot_campeonato
            (id_slot_campeonato, id_campeonato),

    FOREIGN KEY (id_jogador)
        REFERENCES jogador (id_jogador)
);


-- 6. PONTUACAO_POSICAO (Armazena as colocações que pontuam em cada campeonato)
CREATE TABLE pontuacao_posicao (
    id_pontuacao_posicao INT PRIMARY KEY AUTO_INCREMENT,
    id_campeonato INT NOT NULL,
    colocacao INT NOT NULL,
    pontos INT NOT NULL,

    UNIQUE (id_campeonato, colocacao),

    CONSTRAINT chk_colocacao_pontuacao
        CHECK (colocacao >= 1),

    CONSTRAINT chk_pontos
        CHECK (pontos >= 0),

    FOREIGN KEY (id_campeonato)
        REFERENCES campeonato (id_campeonato)
);


-- 7. PARTIDA (Armazena as partidas de cada campeonato)
CREATE TABLE partida (
    id_partida INT PRIMARY KEY AUTO_INCREMENT,
    id_campeonato INT NOT NULL,
    numero_partida INT NOT NULL,
    mapa ENUM(
        'Erangel',
        'Sanhok',
        'Vikendi',
        'Nusa',
        'Rondo',
        'Karakin',
        'Miramar',
        'Livik'
    ) NOT NULL,
    data_hora DATETIME NOT NULL,
    pa_dobrado BOOLEAN NOT NULL DEFAULT FALSE,

    UNIQUE (id_campeonato, numero_partida),
    UNIQUE (id_partida, id_campeonato),

    CONSTRAINT chk_numero_partida
        CHECK (numero_partida >= 1),

    FOREIGN KEY (id_campeonato)
        REFERENCES campeonato (id_campeonato)
);


-- 8. RESULTADO_SLOT_PARTIDA (Registra a colocação de cada SLOT em cada partida)
CREATE TABLE resultado_slot_partida (
    id_resultado INT PRIMARY KEY AUTO_INCREMENT,
    id_partida INT NOT NULL,
    id_slot_campeonato INT NOT NULL,
    id_campeonato INT NOT NULL,
    colocacao INT NOT NULL,

    UNIQUE (id_partida, id_slot_campeonato),
    UNIQUE (id_partida, colocacao),
    UNIQUE (id_resultado, id_slot_campeonato),

    CONSTRAINT chk_colocacao_resultado
        CHECK (colocacao >= 1),

    FOREIGN KEY (id_partida, id_campeonato)
        REFERENCES partida (id_partida, id_campeonato),

    FOREIGN KEY (id_slot_campeonato, id_campeonato)
        REFERENCES slot_campeonato
            (id_slot_campeonato, id_campeonato)
);


-- 9. PARTICIPACAO_JOGADOR (Registra a participação e os abates individuais em cada partida)
CREATE TABLE participacao_jogador (
    id_participacao INT PRIMARY KEY AUTO_INCREMENT,
    id_resultado INT NOT NULL,
    id_slot_campeonato INT NOT NULL,
    id_slot_jogador INT NOT NULL,
    quantidade_abates INT NOT NULL DEFAULT 0,
    UNIQUE (id_resultado , id_slot_jogador),
    CONSTRAINT chk_quantidade_abates CHECK (quantidade_abates >= 0),
    FOREIGN KEY (id_resultado , id_slot_campeonato)
        REFERENCES resultado_slot_partida (id_resultado , id_slot_campeonato),
    FOREIGN KEY (id_slot_jogador , id_slot_campeonato)
        REFERENCES slot_jogador (id_slot_jogador , id_slot_campeonato)
);