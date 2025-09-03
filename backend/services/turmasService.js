const db = require('../db');

class TurmasService {
  static cadastrar(dados) {
    return new Promise((resolve, reject) => {
      const { nome, horario } = dados;
      db.query('INSERT INTO Turmas (nome, horario) VALUES (?, ?)', 
        [nome, horario], 
        (err, results) => {
          if (err) reject(err);
          else resolve({ id: results.insertId });
        }
      );
    });
  }

  static buscar(id = null) {
    return new Promise((resolve, reject) => {
      let sql = id ? 'SELECT * FROM Turmas WHERE id = ?' : 'SELECT * FROM Turmas';
      let params = id ? [id] : [];
      
      db.query(sql, params, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static atualizar(id, dados) {
    return new Promise((resolve, reject) => {
      const { nome, horario } = dados;
      db.query('UPDATE Turmas SET nome = ?, horario = ? WHERE id = ?',
        [nome, horario, id],
        (err, results) => {
          if (err) reject(err);
          else resolve(results.affectedRows > 0);
        }
      );
    });
  }

  static deletar(id) {
    return new Promise((resolve, reject) => {
      db.query('DELETE FROM Turmas WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        else resolve(results.affectedRows > 0);
      });
    });
  }
}

module.exports = TurmasService;