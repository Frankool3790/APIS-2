const db = require('../config/config');

const PlanFunebre = {};

PlanFunebre.create = (plan, result) => {
    const sql = `
    INSERT INTO planes_funebres(
        nombre,
        descripcion,
        precio_mensual,
        precio_anual,
        servicios_incluidos,
        duracion_meses,
        estado
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sql, [
        plan.nombre,
        plan.descripcion,
        plan.precio_mensual,
        plan.precio_anual,
        plan.servicios_incluidos,  // Puedes guardar como JSON string o texto separado por comas
        plan.duracion_meses,
        plan.estado || 'activo'
    ], (err, res) => {
        if (err) {
            console.log('Error al crear plan fúnebre: ', err);
            result(err, null);
        } else {
            console.log('Plan fúnebre creado correctamente: ', { id: res.insertId, ...plan });
            result(null, { id: res.insertId, ...plan });
        }
    });
};

PlanFunebre.findAll = (result) => {
    const sql = `SELECT * FROM planes_funebres ORDER BY nombre`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al listar planes fúnebres: ', err);
            result(err, null);
        } else {
            console.log('Planes fúnebres encontrados: ', data.length);
            result(null, data);
        }
    });
};

PlanFunebre.findById = (id, result) => {
    const sql = `SELECT * FROM planes_funebres WHERE id = ?`;

    db.query(sql, [id], (err, data) => {
        if (err) {
            console.log('Error al consultar plan fúnebre: ', err);
            result(err, null);
        } else {
            console.log('Plan fúnebre consultado: ', data[0]);
            result(null, data[0]);
        }
    });
};

PlanFunebre.update = (plan, result) => {
    const sql = `
    UPDATE planes_funebres SET
        nombre = ?,
        descripcion = ?,
        precio_mensual = ?,
        precio_anual = ?,
        servicios_incluidos = ?,
        duracion_meses = ?,
        estado = ?
    WHERE id = ?`;

    db.query(sql, [
        plan.nombre,
        plan.descripcion,
        plan.precio_mensual,
        plan.precio_anual,
        plan.servicios_incluidos,
        plan.duracion_meses,
        plan.estado,
        plan.id
    ], (err, res) => {
        if (err) {
            console.log('Error al actualizar plan fúnebre: ', err);
            result(err, null);
        } else {
            console.log('Plan fúnebre actualizado correctamente: ', plan);
            result(null, plan);
        }
    });
};

PlanFunebre.delete = (id, result) => {
    const sql = `DELETE FROM planes_funebres WHERE id = ?`;
    db.query(sql, [id], (err, res) => {
        if (err) {
            console.log('Error al eliminar plan fúnebre: ', err);
            result(err, null);
        } else {
            console.log('Plan fúnebre eliminado correctamente: ', id);
            result(null, res);
        }
    });
};

module.exports = PlanFunebre;