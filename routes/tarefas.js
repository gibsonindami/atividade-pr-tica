const express = require('express');
const { body, validationResult } = require('express-validator');
const TarefasModel = require('../models/tarefasModel');

const router = express.Router();

// Validações para create e update
const tarefaValidation = [
    body('titulo').notEmpty().withMessage('Título é obrigatório').isLength({ min: 3 }).withMessage('Título deve ter pelo menos 3 caracteres'),
    body('descricao').optional().isLength({ max: 500 }).withMessage('Descrição deve ter no máximo 500 caracteres')
];

// Listar tarefas
router.get('/', (req, res) => {
    TarefasModel.getAll((err, tarefas) => {
        if (err) {
            return res.status(500).send('Erro ao buscar tarefas');
        }
        res.render('tarefas/index', { tarefas });
    });
});

// Form para nova tarefa
router.get('/new', (req, res) => {
    res.render('tarefas/new');
});

// Criar tarefa
router.post('/', tarefaValidation, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render('tarefas/new', { errors: errors.array() });
    }
    const { titulo, descricao } = req.body;
    TarefasModel.create(titulo, descricao, (err) => {
        if (err) {
            return res.status(500).send('Erro ao criar tarefa');
        }
        res.redirect('/tarefas');
    });
});

// Form para editar
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    TarefasModel.getById(id, (err, tarefa) => {
        if (err || !tarefa) {
            return res.status(404).send('Tarefa não encontrada');
        }
        res.render('tarefas/edit', { tarefa });
    });
});

// Atualizar tarefa
router.put('/:id', tarefaValidation, (req, res) => {
    const { id } = req.params;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        TarefasModel.getById(id, (err, tarefa) => {
            return res.render('tarefas/edit', { tarefa, errors: errors.array() });
        });
        return;
    }
    const { titulo, descricao } = req.body;
    TarefasModel.update(id, titulo, descricao, (err) => {
        if (err) {
            return res.status(500).send('Erro ao atualizar tarefa');
        }
        res.redirect('/tarefas');
    });
});

// Exclusão lógica
router.delete('/:id/logico', (req, res) => {
    const { id } = req.params;
    TarefasModel.softDelete(id, (err) => {
        if (err) {
            return res.status(500).send('Erro ao deletar tarefa logicamente');
        }
        res.redirect('/tarefas');
    });
});

// Exclusão física
router.delete('/:id/fisico', (req, res) => {
    const { id } = req.params;
    TarefasModel.hardDelete(id, (err) => {
        if (err) {
            return res.status(500).send('Erro ao deletar tarefa fisicamente');
        }
        res.redirect('/tarefas');
    });
});

module.exports = router;