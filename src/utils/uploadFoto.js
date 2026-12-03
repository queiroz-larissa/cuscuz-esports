var fs = require("fs");
var path = require("path");
var crypto = require("crypto");

function salvarFoto(foto) {

    var formato = foto.match(
        /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/
    );

    if (!formato) {
        throw new Error("Formato de imagem inválido.");
    }

    var extensao = formato[1];

    var imagem = Buffer.from(formato[2], "base64");

    if (imagem.length === 0 ||
        imagem.length > 5 * 1024 * 1024) {

        throw new Error("A foto deve possuir até 5 MB.");

    }

    // Verifica a assinatura do arquivo

    var imagemValida = false;

    if (extensao === "jpeg") {

        imagemValida =
            imagem[0] === 255 &&
            imagem[1] === 216 &&
            imagem[2] === 255;

        extensao = "jpg";

    } else if (extensao === "png") {

        imagemValida =
            imagem.subarray(0, 8).toString("hex") ===
            "89504e470d0a1a0a";

    } else if (extensao === "webp") {

        imagemValida =
            imagem.toString("ascii", 0, 4) === "RIFF" &&
            imagem.toString("ascii", 8, 12) === "WEBP";

    }

    if (!imagemValida) {
        throw new Error("O arquivo não é uma imagem válida.");
    }

    // Gera um nome único para a foto

    var nomeArquivo =
        crypto.randomBytes(16).toString("hex") +
        "." + extensao;

    var diretorio = path.join(
        __dirname,
        "../../public/assets/imgs/jogadores"
    );

    // Cria o diretório caso não exista

    fs.mkdirSync(diretorio, { recursive: true });

    // Salva a imagem

    fs.writeFileSync(
        path.join(diretorio, nomeArquivo),
        imagem,
        { flag: "wx" }
    );

    return "/assets/imgs/jogadores/" + nomeArquivo;

}

function excluirFoto(caminhoFoto) {

    if (
        !caminhoFoto ||
        !/^\/assets\/imgs\/jogadores\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(caminhoFoto)
    ) {
        return;
    }

    var caminhoArquivo = path.join(
        __dirname,
        "../../public",
        caminhoFoto
    );

    try {

        fs.unlinkSync(caminhoArquivo);

    } catch (erro) {

        if (erro.code !== "ENOENT") {
            console.error("Erro ao excluir foto:", erro);
        }

    }

}

module.exports = {
    salvarFoto,
    excluirFoto
};