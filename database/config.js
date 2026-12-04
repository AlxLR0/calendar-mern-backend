const mongoose = require('mongoose');

const dbConection = async () => {
    try {
        await mongoose.connect(process.env.DB_CONECTION);

        console.log('DB ONLINE');

    } catch (error) {
        console.log(error);
        throw new Error('ERROR A LA HORA DE INICIALIZAR LA DB');

    }
}

module.exports = {
    dbConection
}