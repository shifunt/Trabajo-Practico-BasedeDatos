import { MongoClient } from 'mongodb';

// Esta es la ruta segura que sacamos hoy de MongoDB Atlas
const uri = "mongodb+srv://alejandronievaa_db_user:MCnuDMRAf84mwmZl@cluster0.kvkz4ke.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

export default async function handler(req, res) {
    // Solo permitimos peticiones POST (cuando el formulario envía datos)
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    try {
        // Conectamos al servidor de MongoDB
        await client.connect();
        
        // Seleccionamos la base de datos y la colección que creamos en Compass
        const database = client.db('delotrolado_db');
        const testimonios = database.collection('testimonios'); // Dejalo con el nombre exacto que tiene en tu Compass actualmente

        // Tomamos los datos que vienen del formulario web
        const nuevoTestimonio = {
            nombre: req.body.nombre || 'Anónimo',
            relato: req.body.relato,
            fecha: new Date() // Le clavamos la fecha y hora exacta del reporte
        };

        // Guardamos el objeto JSON en la base de datos
        const resultado = await testimonios.insertOne(nuevoTestimonio);

        // Devolvemos una respuesta exitosa
        return res.status(200).json({ success: true, message: 'Relato guardado en el más allá', id: resultado.insertedId });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Hubo un error al conectar con el más allá' });
    } finally {
        // Cerramos la conexión para no saturar el servidor gratis
        await client.close();
    }
}