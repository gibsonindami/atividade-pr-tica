const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const tarefasRoutes = require('./routes/tarefas');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/tarefas', tarefasRoutes);

// Home
app.get('/', (req, res) => {
    res.redirect('/tarefas');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});