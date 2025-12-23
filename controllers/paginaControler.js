import {Viaje} from "../models/viaje.js";
import {where} from "sequelize";
import {Testimonial} from "../models/Testimoniales.js";

const paginaInicio = async (req, res) => {
    const promiseDB =[];
    promiseDB.push(Viaje.findAll({limit:3}));
    promiseDB.push(Testimonial.findAll({
        limit:3,
        order: [["Id","DESC"]],
    }));
    try{
        const resultado = await Promise.all(promiseDB);
        res.render('inicio',{
            pagina: 'Inicio',
            clase :'home',
            viajes : resultado[0],
            testimonios : resultado[1]
        });
    }
    catch(err){
        console.log(err);
    }
}
const paginaNosotros = (req, res) => {
    res.render('nosotros',{
        pagina: 'Nosotros',
    });
}
const paginaViajes = async (req, res) => {
   //consulta BD
    const viajes = await Viaje.findAll();
    res.render('viajes',{
        pagina: 'Viajes Disponibles',
        viajes: viajes,
    });
}
const paginaTestimonios = async (req, res)=> {
    try {
        const testimonios = await Testimonial.findAll({
            limit:6,
            order : [["Id", "DESC"]],
        });
        res.render('testimonios', {
            pagina: 'Testimonios',
            testimonios: testimonios,
        });
    } catch (err) {
        console.log(err);
    }
};

const paginaDetallesViajes = async (req, res) => {
     const {slug} = req.params;

     try{
         const resultado = await Viaje.findOne({where:{slug:slug}});
         res.render('viaje',{
             pagina: 'Informacion del Viaje',
             resultado: resultado,
         })
     }
     catch (error) {
         console.error(error);
     }
}
const guardarTestimonios = async (req, res)=> {
    console.log("guardarTestimonios");
    console.log(req.body);

    const {nombre, correo, mensaje} = req.body;
    const errores = [];

    if (nombre.trim() === '') {
        errores.push({mensaje: 'El nombre está vacio'});
    }
    if (correo.trim() === '') {
        errores.push({mensaje: 'El correo está vacio'});
    }
    if (mensaje.trim() === '') {
        errores.push({mensaje: 'El mensaje está vacio'});
    }
    if (errores.length > 0) {
        const testimonios = await Testimonial.findAll({
            limit:6,
            order : [["Id", "DESC"]],
        });
        res.render('testimonios', {
        pagina: 'Testimonios',
        errores: errores,
        nombre: nombre,
        correo: correo,
        mensaje: mensaje,
        testimonios: testimonios,
    }); }
    else{//almacenar en la base de datos
        try{
            await Testimonial.create({nombre: nombre, correoelectronico:correo, mensaje: mensaje});
            res.redirect('/testimonios');
        }
        catch(error){
            console.error(error);
        }
    }
}

export {
    paginaInicio,
    paginaNosotros,
    paginaViajes,
    paginaTestimonios,
    paginaDetallesViajes,
    guardarTestimonios,
}
