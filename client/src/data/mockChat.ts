export const MOCK_CHATS = [
    {
        _id: 'c1',
        participants: [
            { _id: '1', nombre: 'Juan Pérez' }, // Client (Me)
            { _id: '2', nombre: 'Ana García' }  // Provider
        ],
        messages: [
            { _id: 'm1', senderId: '1', content: 'Hi, I authorized the payment for the logo design.', timestamp: '2023-10-25T10:30:00Z' },
            { _id: 'm2', senderId: '2', content: 'Great! I will start working on it immediately.', timestamp: '2023-10-25T10:32:00Z' }
        ]
    }
];
