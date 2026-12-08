
/*
    /api/events
*/
//obtener eventos

const { Router } = require('express');
const router = Router();
const { validarJWT } = require('../middlewares/validar-jws');
const { getEventos, crearEvento, actualizarEvento, eliminarEvento } = require('../controllers/events');

router.get('/', validarJWT, getEventos);

//crear un nuevo evento
router.post('/', validarJWT, crearEvento);

//actualizar evento
router.put('/:id', validarJWT, actualizarEvento);

//borrar evento
router.delete('/:id', validarJWT, eliminarEvento);


module.exports = router;
