const express = require('express');

const router = express.Router();

const {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    updateUserStatus
} = require('../controllers/userController');

// GET - все пользователи
router.get('/', getUsers);

// POST - создать пользователя
router.post('/', createUser);

// GET - один пользователь
router.get('/:id', getUserById);

// PUT - обновить пользователя
router.put('/:id', updateUser);

// DELETE - удалить пользователя
router.delete('/:id', deleteUser);

// PATCH - изменить статус
router.patch('/:id/status', updateUserStatus);

module.exports = router;