const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./tarefas.db');

// Criar tabela se não existir
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descricao TEXT,
        deleted INTEGER DEFAULT 0
    )`);
});

class TarefasModel {
    // Criar tarefa
    static create(titulo, descricao, callback) {
        const sql = `INSERT INTO tarefas (titulo, descricao) VALUES (?, ?)`;
        db.run(sql, [titulo, descricao], function(err) {
            callback(err, this.lastID);
        });
    }

    // Listar tarefas (excluindo deletadas logicamente)
    static getAll(callback) {
        const sql = `SELECT * FROM tarefas WHERE deleted = 0`;
        db.all(sql, [], callback);
    }

    // Obter tarefa por ID
    static getById(id, callback) {
        const sql = `SELECT * FROM tarefas WHERE id = ? AND deleted = 0`;
        db.get(sql, [id], callback);
    }

    // Atualizar tarefa
    static update(id, titulo, descricao, callback) {
        const sql = `UPDATE tarefas SET titulo = ?, descricao = ? WHERE id = ? AND deleted = 0`;
        db.run(sql, [titulo, descricao, id], callback);
    }

    // Exclusão lógica
    static softDelete(id, callback) {
        const sql = `UPDATE tarefas SET deleted = 1 WHERE id = ?`;
        db.run(sql, [id], callback);
    }

    // Exclusão física
    static hardDelete(id, callback) {
        const sql = `DELETE FROM tarefas WHERE id = ?`;
        db.run(sql, [id], callback);
    }
}

module.exports = TarefasModel;