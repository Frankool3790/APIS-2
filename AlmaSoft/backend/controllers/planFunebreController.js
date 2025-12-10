const PlanFunebre = require('../models/planFunebre');

module.exports = {

    register(req, res) {
        const plan = req.body;

        PlanFunebre.create(plan, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear plan fúnebre',
                    error: err
                });
            } else {
                return res.status(201).json({
                    success: true,
                    message: 'Plan fúnebre creado correctamente',
                    data: data
                });
            }
        });
    },

    getAllPlanes(req, res) {
        PlanFunebre.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al listar planes fúnebres',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Lista de planes fúnebres',
                data: data
            });
        });
    },

    getPlanById(req, res) {
        const id = req.params.id;
        PlanFunebre.findById(id, (err, plan) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar el plan fúnebre',
                    error: err
                });
            }
            if (!plan) {
                return res.status(404).json({
                    success: false,
                    message: 'Plan fúnebre no encontrado'
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Plan fúnebre encontrado',
                data: plan
            });
        });
    },

    update(req, res) {
        const plan = req.body;
        PlanFunebre.update(plan, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al actualizar plan fúnebre',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Plan fúnebre actualizado correctamente',
                data: data
            });
        });
    },

    getPlanDelete(req, res) {
        const id = req.params.id;
        PlanFunebre.delete(id, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al eliminar plan fúnebre',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Plan fúnebre eliminado correctamente',
                data: data
            });
        });
    }
};