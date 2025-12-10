const Afiliacion = require('../models/afiliacion');

module.exports = {

    register(req, res) {
        const afiliacion = req.body;

        Afiliacion.create(afiliacion, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al crear afiliación',
                    error: err
                });
            } else {
                return res.status(201).json({
                    success: true,
                    message: 'Afiliación creada correctamente',
                    data: data
                });
            }
        });
    },

    getAllAfiliaciones(req, res) {
        Afiliacion.findAll((err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al listar afiliaciones',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Lista de afiliaciones',
                data: data
            });
        });
    },

    getAfiliacionById(req, res) {
        const id = req.params.id;
        Afiliacion.findById(id, (err, afiliacion) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al consultar la afiliación',
                    error: err
                });
            }
            if (!afiliacion) {
                return res.status(404).json({
                    success: false,
                    message: 'Afiliación no encontrada'
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Afiliación encontrada',
                data: afiliacion
            });
        });
    },

    update(req, res) {
        const afiliacion = req.body;
        Afiliacion.update(afiliacion, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al actualizar afiliación',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Afiliación actualizada correctamente',
                data: data
            });
        });
    },

    getAfiliacionDelete(req, res) {
        const id = req.params.id;
        Afiliacion.delete(id, (err, data) => {
            if (err) {
                return res.status(501).json({
                    success: false,
                    message: 'Error al eliminar afiliación',
                    error: err
                });
            }
            return res.status(200).json({
                success: true,
                message: 'Afiliación eliminada correctamente',
                data: data
            });
        });
    }
};