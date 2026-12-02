var mysql = require("mysql2");

// CONFIGURAÇÃO DA CONEXÃO MYSQL

var mySqlConfig = {
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    dateStrings: true
};

// EXECUÇÃO DAS INSTRUÇÕES SQL

function executar(instrucao, parametros = []) {

    if (
        process.env.AMBIENTE_PROCESSO !== "producao" &&
        process.env.AMBIENTE_PROCESSO !== "desenvolvimento"
    ) {
        return Promise.reject("AMBIENTE NÃO CONFIGURADO EM .env");
    }

    return new Promise(function (resolve, reject) {

        var conexao = mysql.createConnection(mySqlConfig);

        conexao.connect(function (erro) {

            if (erro) {
                conexao.destroy();
                reject(erro);
                return;
            }

            conexao.query(instrucao, parametros, function (erro, resultados) {

                conexao.end();

                if (erro) {
                    reject(erro);
                    return;
                }

                resolve(resultados);

            });

        });

    });

}

module.exports = {
    executar
};
