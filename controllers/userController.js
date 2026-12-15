const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'users.json');

// Получить данные из JSON
const readUsers = async () => {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
};

// Сохранить данные в JSON
const writeUsers = async (users) => {
    await fs.writeFile(filePath, JSON.stringify(users, null, 2));
};

// GET /api/users
// Получить всех пользователей
const getUsers = async (req, res) => {
    const users = await readUsers();

    res.status(200).json({
        success: true,
        message: 'Список пользователей',
        data: users
    });
};

// POST /api/users
// Создать пользователя
const createUser = async (req, res) => {
    const { name, email, age, status = true } = req.body;

    if (!name || !email || !Number.isInteger(age) || typeof status !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Укажите корректные name, email, age и status'
        });
    }

    const users = await readUsers();

    const newUser = {
        id: users.length ? Math.max(...users.map(user => user.id)) + 1 : 1,
        name,
        email,
        age,
        status
    };

    users.push(newUser);

    await writeUsers(users);

    res.status(201).json({
        success: true,
        message: 'Пользователь успешно создан',
        data: newUser
    });
};

// GET /api/users/:id
// Получить одного пользователя
const getUserById = async (req, res) => {
    const id = Number(req.params.id);

    const users = await readUsers();

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'Пользователь не найден'
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
};

// PUT /api/users/:id
// Полностью изменить пользователя
const updateUser = async (req, res) => {
    const id = Number(req.params.id);
    const { name, email, age, status } = req.body;

    if (!name || !email || !Number.isInteger(age) || typeof status !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Для обновления укажите все поля пользователя'
        });
    }

    const users = await readUsers();

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Пользователь не найден'
        });
    }

    users[index] = {
        id,
        name,
        email,
        age,
        status
    };

    await writeUsers(users);

    res.status(200).json({
        success: true,
        message: 'Пользователь успешно обновлён',
        data: users[index]
    });
};

// DELETE /api/users/:id
// Удалить пользователя
const deleteUser = async (req, res) => {
    const id = Number(req.params.id);

    const users = await readUsers();

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'Пользователь не найден'
        });
    }

    const filteredUsers = users.filter(user => user.id !== id);

    await writeUsers(filteredUsers);

    res.status(200).json({
        success: true,
        message: 'Пользователь успешно удалён',
        data: user
    });
};

// PATCH /api/users/:id/status
// Изменить только статус пользователя
const updateUserStatus = async (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (typeof status !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Статус должен быть true или false'
        });
    }

    const users = await readUsers();

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'Пользователь не найден'
        });
    }

    user.status = status;

    await writeUsers(users);

    res.status(200).json({
        success: true,
        message: 'Статус пользователя успешно изменён',
        data: user
    });
};

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    updateUserStatus
};