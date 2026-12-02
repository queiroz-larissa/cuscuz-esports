
var express = require("express");
var router = express.Router();

var dashboardController = require(
    "../controllers/dashboardController"
);

router.get("/campeonatos", function (req, res) {

    dashboardController.listarCampeonatos(req, res);

});

router.get("/ranking/:idCampeonato", function (req, res) {

    dashboardController.buscarRanking(req, res);

});

module.exports = router;
