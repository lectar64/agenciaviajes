import sequelize from 'sequelize';
import db from '../config/db.js';
import Sequelize from "sequelize";

export const Testimonial = db.define('testimoniales', {
    nombre:{
     type: Sequelize.STRING,
    },
    correoelectronico:{
        type: Sequelize.STRING,
    },
    mensaje:{
        type: Sequelize.STRING,
    },
});