export const MOCK_USERS = [
    {
        _id: '1',
        nombre: 'Juan Pérez',
        email: 'cliente@example.com',
        password: 'password123',
        rol: 'CLIENTE',
    },
    {
        _id: '2',
        nombre: 'Ana García',
        email: 'proveedor1@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
    {
        _id: '3',
        nombre: 'Carlos López',
        email: 'proveedor2@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
    {
        _id: '4',
        nombre: 'Maria Rodriguez',
        email: 'proveedor3@example.com',
        password: 'password123',
        rol: 'PROVEEDOR',
    },
];

export const MOCK_SERVICES = [
    {
        _id: '101',
        titulo: 'Professional Minimalist Logo Design',
        descripcion: 'I will create a modern and minimalist logo for your brand. Includes 3 revisions and vector files. Perfect for startups and rebranding.',
        precio: 50,
        categoria: 'Tecnología',
        providerId: MOCK_USERS[1],
        rating: 4.9,
        reviews: 120,
        image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        _id: '102',
        titulo: 'Full Stack Web Development with React',
        descripcion: 'Complete website with React and Node.js. Responsive design, SEO optimized, and fast loading. I have 5 years of experience.',
        precio: 500,
        categoria: 'Tecnología',
        providerId: MOCK_USERS[1],
        rating: 5.0,
        reviews: 45,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        _id: '103',
        titulo: 'High School Math Tutoring',
        descripcion: 'Reinforcement classes for high school level. Algebra, Calculus, and Trigonometry. Patient and clear teaching style.',
        precio: 25,
        categoria: 'Educación',
        providerIndex: 2,
        providerId: MOCK_USERS[2],
        rating: 4.8,
        reviews: 32,
        image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        _id: '104',
        titulo: 'Deep Home Cleaning Service',
        descripcion: 'Detailed cleaning service for apartments up to 3 rooms. We use eco-friendly products safe for pets and children.',
        precio: 80,
        categoria: 'Hogar',
        providerId: MOCK_USERS[2],
        rating: 4.7,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1581578731117-104f8a746924?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        _id: '105',
        titulo: 'Outdoor Portrait Photography',
        descripcion: '1-hour outdoor session. Delivery of 20 high-resolution edited photos. Perfect for social media or professional portfolios.',
        precio: 120,
        categoria: 'Eventos',
        providerId: MOCK_USERS[3],
        rating: 5.0,
        reviews: 15,
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
        _id: '106',
        titulo: 'Personalized Nutrition Plan',
        descripcion: 'Weekly meal plan adapted to your goals (weight loss, muscle gain). Includes a 45-min video call consultation.',
        precio: 40,
        categoria: 'Salud y Bienestar',
        providerId: MOCK_USERS[3],
        rating: 4.9,
        reviews: 67,
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
];

export const MOCK_BOOKINGS: any[] = [];
