const db = require('../config/config');

const Afiliacion = {};

Afiliacion.create = (afiliacion, result) => {
    const sql = `
    INSERT INTO afiliaciones(
        usuario_id,
        plan_id,
        fecha_afiliacion,
        estado,
        beneficiario_nombre,
        beneficiario_dni,
        beneficiario_parentesco
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [
        afiliacion.usuario_id,
        afiliacion.plan_id,
        afiliacion.fecha_afiliacion || new Date(),
        afiliacion.estado || 'pendiente',
        afiliacion.beneficiario_nombre,
        afiliacion.beneficiario_dni,
        afiliacion.beneficiario_parentesco
    ], (err, res) => {
        if (err) {
            console.log('Error al crear afiliación: ', err);
            result(err, null);
        } else {
            console.log('Afiliación creada correctamente: ', { id: res.insertId, ...afiliacion });
            result(null, { id: res.insertId, ...afiliacion });
        }
    });
};

Afiliacion.findAll = (result) => {
    const sql = `
    SELECT 
        a.id, a.usuario_id, a.plan_id, a.fecha_afiliacion, a.estado,
        a.beneficiario_nombre, a.beneficiario_dni, a.beneficiario_parentesco,
        u.name AS usuario_nombre, u.lastname AS usuario_apellido
    FROM afiliaciones a
    JOIN users u ON a.usuario_id = u.id`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al listar afiliaciones: ', err);
            result(err, null);
        } else {
            console.log('Afiliaciones encontradas: ', data.length);
            result(null, data);
        }
    });
};

Afiliacion.findById = (id, result) => {
    const sql = `
    SELECT * FROM afiliaciones WHERE id = ?`;

    db.query(sql, [id], (err, data) => {
        if (err) {
            console.log('Error al consultar afiliación: ', err);
            result(err, null);
        } else {
            console.log('Afiliación consultada: ', data[0]);
            result(null, data[0]);
        }
    });
};

Afiliacion.update = (afiliacion, result) => {
    const sql = `
    UPDATE afiliaciones SET
        plan_id = ?,
        estado = ?,
        beneficiario_nombre = ?,
        beneficiario_dni = ?,
        beneficiario_parentesco = ?
    WHERE id = ?`;

    db.query(sql, [
        afiliacion.plan_id,
        afiliacion.estado,
        afiliacion.beneficiario_nombre,
        afiliacion.beneficiario_dni,
        afiliacion.beneficiario_parentesco,
        afiliacion.id
    ], (err, res) => {
        if (err) {
            console.log('Error al actualizar afiliación: ', err);
            result(err, null);
        } else {
            console.log('Afiliación actualizada correctamente: ', afiliacion);
            result(null, afiliacion);
        }
    });
};

Afiliacion.delete = (id, result) => {
    const sql = `DELETE FROM afiliaciones WHERE id = ?`;
    db.query(sql, [id], (err, res) => {
        if (err) {
            console.log('Error al eliminar afiliación: ', err);
            result(err, null);
        } else {
            console.log('Afiliación eliminada correctamente: ', id);
            result(null, res);
        }
    });
};

module.exports = Afiliacion;