const Reporte = require('../models/reportes');

module.exports = {

    getAfiliacionesPorPlan(req, res) {
        Reporte.afiliacionesPorPlan((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al generar reporte de afiliaciones por plan',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Reporte de afiliaciones por plan',
                data: data
            });
        });
    },

    getAfiliacionesPorEstado(req, res) {
        Reporte.afiliacionesPorEstado((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al generar reporte por estado',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Reporte de afiliaciones por estado',
                data: data
            });
        });
    },

    getIngresosMensuales(req, res) {
        Reporte.ingresosMensuales((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al generar reporte de ingresos',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Reporte de ingresos mensuales estimados',
                data: data
            });
        });
    },

    getResumenGeneral(req, res) {
        Reporte.resumenGeneral((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al generar resumen general',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Resumen general del sistema',
                data: data
            });
        });
    }
};