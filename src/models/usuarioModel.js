
var database = require("../database/config");

// ==========================================
// BUSCAR USUÁRIO POR E-MAIL
// ==========================================

function buscarPorEmail(email) {

    var instrucaoSql = `
        SELECT
            id_usuario,
            nome,
            email,
            senha_hash
        FROM usuario
        WHERE email = ?;
    `;

    return database.executar(instrucaoSql, [email]);
}

// ==========================================
// BUSCAR USUÁRIO POR ID
// ==========================================

function buscarPorId(idUsuario) {

    var instrucaoSql = `
        SELECT
            id_usuario,
            nome,
            email
        FROM usuario
        WHERE id_usuario = ?;
    `;

    return database.executar(instrucaoSql, [idUsuario]);
}

// ==========================================
// CADASTRAR ADMINISTRADOR
// ==========================================

function cadastrar(nome, email, senhaHash) {

    var instrucaoSql = `
        INSERT INTO usuario (
            nome,
            email,
            senha_hash
        )
        VALUES (?, ?, ?);
    `;

    return database.executar(instrucaoSql, [
        nome,
        email,
        senhaHash
    ]);
}

module.exports = {
    buscarPorEmail,
    buscarPorId,
    cadastrar
};
