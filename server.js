const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');

const app = express();

const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Главная страница
app.get('/', (req, res) => {
    res.json({
        message: 'Users API is working!'
    });
});

// Подключаем маршруты
app.use('/api/users', userRoutes);

// Обработка неизвестных маршрутов
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Запускаем сервер
app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});