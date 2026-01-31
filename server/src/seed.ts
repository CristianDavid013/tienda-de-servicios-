import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User';
import Service from './models/Service';
import Booking from './models/Booking';
import { connectDB } from './config/db';

dotenv.config();

const users = [
    {
        nombre: 'Juan Pérez',
        email: 'cliente@example.com',
        password: 'password123',
        rol: 'CLIENTE',
    },
    {
        nombre: 'Ana García',
        email: 'proveedor1@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
    {
        nombre: 'Carlos López',
        email: 'proveedor2@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
    {
        nombre: 'Maria Rodriguez',
        email: 'proveedor3@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
];

const services = [
    {
        titulo: 'Diseño de Logo Profesional',
        descripcion: 'Crearé un logo moderno y minimalista para tu marca. Incluye 3 revisiones y archivos vectoriales.',
        precio: 50,
        categoria: 'Tecnología',
        providerIndex: 1, // Ana
    },
    {
        titulo: 'Desarrollo Web Full Stack',
        descripcion: 'Sitio web completo con React y Node.js. Diseño responsivo y SEO básico incluido.',
        precio: 500,
        categoria: 'Tecnología',
        providerIndex: 1, // Ana
    },
    {
        titulo: 'Clases Particulares de Matemáticas',
        descripcion: 'Clases de refuerzo para nivel secundaria y bachillerato. Álgebra, Cáclulo y Trigonometría.',
        precio: 25,
        categoria: 'Educación',
        providerIndex: 2, // Carlos
    },
    {
        titulo: 'Limpieza Profunda de Hogar',
        descripcion: 'Servicio de limpieza detallada para apartamentos de hasta 3 habitaciones. Productos ecológicos.',
        precio: 80,
        categoria: 'Hogar',
        providerIndex: 2, // Carlos
    },
    {
        titulo: 'Sesión Fotográfica de Retratos',
        descripcion: 'Sesión de 1 hora en exteriores. Entrega de 20 fotos editadas en alta resolución.',
        precio: 120,
        categoria: 'Eventos',
        providerIndex: 3, // Maria
    },
    {
        titulo: 'Asesoría Nutricional Personalizada',
        descripcion: 'Plan de alimentación semanal adaptado a tus objetivos. Incluye videollamada de 45 min.',
        precio: 40,
        categoria: 'Salud y Bienestar',
        providerIndex: 3, // Maria
    }
];

const seedDB = async () => {
    try {
        await connectDB();

        await Booking.deleteMany({});
        await Service.deleteMany({});
        await User.deleteMany({});

        console.log('Data destroyed...');

        const createdUsers = [];

        for (const user of users) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(user.password, salt);
            const newUser = await User.create({ ...user, password: hashedPassword });
            createdUsers.push(newUser);
        }

        console.log('Users imported...');

        for (const service of services) {
            await Service.create({
                ...service,
                providerId: createdUsers[service.providerIndex]._id as any
            });
        }

        console.log('Services imported...');

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedDB();
