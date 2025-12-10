const db = require('../config/config');

const Reporte = {};

// Reporte: Cantidad de afiliaciones por plan
Reporte.afiliacionesPorPlan = (result) => {
    const sql = `
    SELECT p.nombre AS plan_nombre, COUNT(a.id) AS total_afiliaciones
    FROM planes_funebres p
    LEFT JOIN afiliaciones a ON p.id = a.plan_id
    GROUP BY p.id, p.nombre
    ORDER BY total_afiliaciones DESC`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al generar reporte de afiliaciones por plan: ', err);
            result(err, null);
        } else {
            console.log('Reporte afiliaciones por plan generado: ', data);
            result(null, data);
        }
    });
};

// Reporte: Afiliaciones por estado
Reporte.afiliacionesPorEstado = (result) => {
    const sql = `
    SELECT estado, COUNT(*) AS total
    FROM afiliaciones
    GROUP BY estado`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al generar reporte por estado: ', err);
            result(err, null);
        } else {
            console.log('Reporte afiliaciones por estado generado: ', data);
            result(null, data);
        }
    });
};

// Reporte: Ingresos estimados mensuales (basado en precio mensual activo)
Reporte.ingresosMensuales = (result) => {
    const sql = `
    SELECT SUM(p.precio_mensual) AS ingresos_mensuales_estimados
    FROM afiliaciones a
    JOIN planes_funebres p ON a.plan_id = p.id
    WHERE a.estado = 'activa'`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al generar reporte de ingresos: ', err);
            result(err, null);
        } else {
            console.log('Reporte de ingresos generado: ', data[0]);
            result(null, data[0] || { ingresos_mensuales_estimados: 0 });
        }
    });
};

// Reporte general: Resumen ejecutivo
Reporte.resumenGeneral = (result) => {
    const sql = `
    SELECT 
        (SELECT COUNT(*) FROM users) AS total_usuarios,
        (SELECT COUNT(*) FROM afiliaciones) AS total_afiliaciones,
        (SELECT COUNT(*) FROM afiliaciones WHERE estado = 'activa') AS afiliaciones_activas,
        (SELECT COUNT(*) FROM planes_funebres) AS total_planes`;

    db.query(sql, (err, data) => {
        if (err) {
            console.log('Error al generar resumen general: ', err);
            result(err, null);
        } else {
            console.log('Resumen general generado: ', data[0]);
            result(null, data[0]);
        }
    });
};

module.exports = Reporte;