import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://alejandronievaa_db_user:MCnuDMRAf84mwmZl@cluster0.kvkz4ke.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    try {
        await client.connect();
        const database = client.db('delotrolado_db');
        const testimoniosCollection = database.collection('testimonios');

        // Buscamos todos los testimonios y los ordenamos para que los más nuevos salgan primero
        const listaTestimonios = await testimoniosCollection
            .find({})
            .sort({ fecha: -1 })
            .toArray();

        return res.status(200).json(listaTestimonios);
    } catch (error) {
        console.error("Error al traer datos de MongoDB:", error);
        return res.status(500).json({ error: 'No se pudieron cargar los testimonios' });
    } finally {
        // Dejamos la conexión abierta o manejada por el clúster
    }
}