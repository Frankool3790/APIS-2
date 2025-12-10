const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

// Reporte: Afiliaciones por plan (ideal para gráfico de barras o pastel)
router.get('/afiliaciones-por-plan', verifyToken, authorizeRoles(['Administrador']), reporteController.getAfiliacionesPorPlan);

// Reporte: Afiliaciones por estado (activa, pendiente, cancelada)
router.get('/afiliaciones-por-estado', verifyToken, authorizeRoles(['Administrador']), reporteController.getAfiliacionesPorEstado);

// Reporte: Ingresos mensuales estimados
router.get('/ingresos-mensuales', verifyToken, authorizeRoles(['Administrador']), reporteController.getIngresosMensuales);

// Reporte: Resumen general del sistema
router.get('/resumen-general', verifyToken, authorizeRoles(['Administrador']), reporteController.getResumenGeneral);

module.exports = router;