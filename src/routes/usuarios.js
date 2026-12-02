
var express = require("express");
var router = express.Router();

var usuarioController = require("../controllers/usuarioController");
var seguranca = require("../utils/seguranca");

// LOGIN

router.post("/autenticar", function (req, res) {

    usuarioController.autenticar(req, res);
});

// CADASTRO DE ADMINISTRADORES

router.post(
    "/cadastrar",
    seguranca.exigirAutenticacao,
    function (req, res) {

        usuarioController.cadastrar(req, res);
    }
);

// VALIDAR SESSÃO

router.get(
    "/sessao",
    seguranca.exigirAutenticacao,
    function (req, res) {

        usuarioController.validarSessao(req, res);
    }
);

// LOGOUT

router.post(
    "/sair",
    seguranca.exigirAutenticacao,
    function (req, res) {

        usuarioController.sair(req, res);
    }
);

module.exports = router;
