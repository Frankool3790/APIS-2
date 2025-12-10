const express = require('express');
const router = express.Router();
const planFunebreController = require('../controllers/planfunebreController');
const { verifyToken, authorizeRoles } = require('../middlewares/authMiddleware');

// Crear un nuevo plan fúnebre
router.post('/createPlan', verifyToken, authorizeRoles(['Administrador']), planFunebreController.register);

// Listar todos los planes fúnebres
router.get('/planes', verifyToken, authorizeRoles(['Administrador']), planFunebreController.getAllPlanes);

// Obtener un plan por ID
router.get('/plan/:id', verifyToken, authorizeRoles(['Administrador']), planFunebreController.getPlanById);

// Actualizar un plan
router.put('/updatePlan', verifyToken, authorizeRoles(['Administrador']), planFunebreController.update);

// Eliminar un plan
router.delete('/deletePlan/:id', verifyToken, authorizeRoles(['Administrador']), planFunebreController.getPlanDelete);

module.exports = router; 