import express from 'express';
import {
    paginaInicio,
    paginaNosotros,
    paginaTestimonios,
    paginaViajes,
    paginaDetallesViajes,
    guardarTestimonios
} from "../controllers/paginaControler.js";

const router = express.Router();


router.get('/',paginaInicio);


router.get('/nosotros',paginaNosotros);


router.get('/testimonios', paginaTestimonios);


router.get('/viajes', paginaViajes);

router.get('/viajes/:slug',paginaDetallesViajes);
router.post('/testimonios', guardarTestimonios);


export default router;