
var usuarioModel = require("../models/usuarioModel");
var seguranca = require("../utils/seguranca");

// ==========================================
// CADASTRAR ADMINISTRADOR
// ==========================================

function cadastrar(req, res) {

    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (typeof nome != "string" ||
        typeof email != "string" ||
        typeof senha != "string") {

        return res.status(400).json({
            mensagem: "Preencha todos os campos."
        });
    }

    nome = nome.trim();
    email = email.trim().toLowerCase();

    if (nome.length == 0 || nome.length > 100) {

        return res.status(400).json({
            mensagem: "Informe um nome válido."
        });
    }

    if (email.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        return res.status(400).json({
            mensagem: "Informe um e-mail válido."
        });
    }

    if (senha.length < 8 || senha.length > 128) {

        return res.status(400).json({
            mensagem: "A senha deve ter entre 8 e 128 caracteres."
        });
    }

    usuarioModel.buscarPorEmail(email)

        .then(function (resultado) {

            if (resultado.length > 0) {

                return res.status(409).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            var senhaHash = seguranca.gerarHashSenha(senha);

            return usuarioModel.cadastrar(
                nome,
                email,
                senhaHash
            ).then(function (resultadoCadastro) {

                res.status(201).json({
                    mensagem: "Administrador cadastrado com sucesso.",
                    id_usuario: resultadoCadastro.insertId
                });
            });
        })

        .catch(function (erro) {

            console.log("Erro no cadastro:", erro.code);

            if (erro.code == "ER_DUP_ENTRY") {

                return res.status(409).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            res.status(500).json({
                mensagem: "Não foi possível realizar o cadastro."
            });
        });
}

// ==========================================
// AUTENTICAR ADMINISTRADOR
// ==========================================

function autenticar(req, res) {

    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (typeof email != "string" ||
        typeof senha != "string") {

        return res.status(400).json({
            mensagem: "Informe o e-mail e a senha."
        });
    }

    email = email.trim().toLowerCase();

    if (email.length == 0 ||
        email.length > 150 ||
        senha.length == 0 ||
        senha.length > 128) {

        return res.status(400).json({
            mensagem: "Informe credenciais válidas."
        });
    }

    usuarioModel.buscarPorEmail(email)

        .then(function (resultado) {

            if (resultado.length == 0) {

                return res.status(401).json({
                    mensagem: "E-mail ou senha incorretos."
                });
            }

            var usuario = resultado[0];

            var senhaValida = seguranca.verificarSenha(
                senha,
                usuario.senha_hash
            );

            if (!senhaValida) {

                return res.status(401).json({
                    mensagem: "E-mail ou senha incorretos."
                });
            }

            var token = seguranca.criarSessao(
                usuario.id_usuario
            );

            res.status(200).json({
                id: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                token: token
            });
        })

        .catch(function (erro) {

            console.log("Erro na autenticação:", erro.code);

            res.status(500).json({
                mensagem: "Não foi possível realizar o login."
            });
        });
}

// ==========================================
// VALIDAR SESSÃO
// ==========================================

function validarSessao(req, res) {

    usuarioModel.buscarPorId(req.idUsuario)

        .then(function (resultado) {

            if (resultado.length == 0) {

                seguranca.encerrarSessao(req.token);

                return res.status(401).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            var usuario = resultado[0];

            res.status(200).json({
                id: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email
            });
        })

        .catch(function (erro) {

            console.log("Erro na validação:", erro.code);

            res.status(500).json({
                mensagem: "Não foi possível validar a sessão."
            });
        });
}

// ==========================================
// ENCERRAR SESSÃO
// ==========================================

function sair(req, res) {

    seguranca.encerrarSessao(req.token);

    res.status(200).json({
        mensagem: "Sessão encerrada com sucesso."
    });
}

module.exports = {
    cadastrar,
    autenticar,
    validarSessao,
    sair
};
