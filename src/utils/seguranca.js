
var crypto = require("crypto");

// ==========================================
// PROTEÇÃO DE SENHAS
// ==========================================

function gerarHashSenha(senha) {

    var salt = crypto.randomBytes(16).toString("hex");

    var hash = crypto.scryptSync(
        senha,
        salt,
        64
    ).toString("hex");

    return salt + ":" + hash;
}

function verificarSenha(senha, senhaHash) {

    if (!senhaHash || !senhaHash.includes(":")) {
        return false;
    }

    var partes = senhaHash.split(":");

    var salt = partes[0];
    var hashArmazenado = Buffer.from(partes[1], "hex");

    var hashInformado = crypto.scryptSync(
        senha,
        salt,
        64
    );

    if (hashArmazenado.length != hashInformado.length) {
        return false;
    }

    return crypto.timingSafeEqual(
        hashArmazenado,
        hashInformado
    );
}

// ==========================================
// CONTROLE DE SESSÕES
// ==========================================

var sessoes = {};

var duracaoSessao = 8 * 60 * 60 * 1000;

function criarSessao(idUsuario) {

    var token = crypto.randomBytes(32).toString("hex");

    sessoes[token] = {
        id_usuario: idUsuario,
        expiraEm: Date.now() + duracaoSessao
    };

    return token;
}

function obterSessao(token) {

    if (!token || !/^[a-f0-9]{64}$/.test(token)) {
        return null;
    }

    var sessao = sessoes[token];

    if (!sessao) {
        return null;
    }

    if (Date.now() >= sessao.expiraEm) {

        delete sessoes[token];

        return null;
    }

    return sessao;
}

function encerrarSessao(token) {

    delete sessoes[token];
}

// ==========================================
// PROTEÇÃO DAS ROTAS ADMINISTRATIVAS
// ==========================================

function exigirAutenticacao(req, res, next) {

    var autorizacao = req.headers.authorization;

    if (!autorizacao || !autorizacao.startsWith("Bearer ")) {

        return res.status(401).json({
            mensagem: "Acesso não autorizado."
        });
    }

    var token = autorizacao.substring(7);

    var sessao = obterSessao(token);

    if (!sessao) {

        return res.status(401).json({
            mensagem: "Sessão inválida ou expirada."
        });
    }

    req.idUsuario = sessao.id_usuario;
    req.token = token;

    next();
}

module.exports = {
    gerarHashSenha,
    verificarSenha,
    criarSessao,
    obterSessao,
    encerrarSessao,
    exigirAutenticacao
};
