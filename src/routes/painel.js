var express = require("express");
var router = express.Router();

var painelController = require("../controllers/painelController");
var seguranca = require("../utils/seguranca");

// Todas as rotas administrativas exigem autenticação
router.use(seguranca.exigirAutenticacao);

// ==========================================
// CARREGAMENTO INICIAL
// ==========================================

router.get("/dados", painelController.carregarDados);

// ==========================================
// JOGADORES
// ==========================================

router.post("/jogadores", painelController.salvarJogador);

router.put("/jogadores/:id", painelController.salvarJogador);

router.delete("/jogadores/:id", painelController.excluirJogador);

// ==========================================
// CAMPEONATOS
// ==========================================

router.post("/campeonatos", painelController.salvarCampeonato);

router.put("/campeonatos/:id", painelController.salvarCampeonato);

router.delete("/campeonatos/:id", painelController.excluirCampeonato);

// ==========================================
// PONTUAÇÃO POR POSIÇÃO
// ==========================================

router.put(
    "/campeonatos/:id/pontuacao",
    painelController.salvarPontuacao
);

// ==========================================
// SLOTS
// ==========================================

router.post("/slots", painelController.salvarSlot);

router.put("/slots/:id", painelController.salvarSlot);

router.delete("/slots/:id", painelController.excluirSlot);

// ==========================================
// PARTIDAS
// ==========================================

router.post("/partidas", painelController.salvarPartida);

router.put("/partidas/:id", painelController.salvarPartida);

router.delete("/partidas/:id", painelController.excluirPartida);

// ==========================================
// RESULTADOS
// ==========================================

router.put(
    "/partidas/:id/resultados",
    painelController.salvarResultados
);

// ==========================================
// PUBLICAÇÃO
// ==========================================

router.put(
    "/campeonatos/:id/publicar",
    painelController.publicarCampeonato
);

module.exports = router;
