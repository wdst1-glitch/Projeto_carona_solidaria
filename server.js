const path = require('path')
const cors = require('cors');
const dotenv = require('dotenv');
const express = require('express')
const sequelize = require('./database')
const Usuario = require('./models/Usuario')
const { conferir } = require('./senha')

const app = express()
const campos = ['nome', 'idade', 'email', 'telefone', 'tipo', 'senha']
const pasta = nome => express.static(path.join(__dirname, nome))

app.use(express.json())
app.use('/CampTaxi', pasta('CampTaxi'))
app.use('/formulario', pasta('formulario'))
app.use('/Imagens%20e%20Videos', pasta('Imagens e Videos'))
app.get('/', (req, res) => res.redirect('/CampTaxi/login/index.html'))

// Busca o usuário das rotas com :id
app.param('id', async (req, res, next, id) => {
    req.usuario = await Usuario.findByPk(id)
    if (!req.usuario) return res.status(404).json({ erro: 'Usuário não encontrado' })
    next()
})

app.post('/login', async (req, res) => {
    const { email, senha } = req.body ?? {}
    const usuario = typeof email === 'string' && await Usuario.findOne({ where: { email } })
    if (!usuario || typeof senha !== 'string' || !conferir(senha, usuario.senha)) {
        return res.status(401).json({ erro: 'E-mail ou senha incorretos' })
    }
    res.json(usuario)
})

app.get('/usuarios', async (req, res) => res.json(await Usuario.findAll()))

app.get('/usuarios/:id', (req, res) => res.json(req.usuario))

app.post('/usuarios', async (req, res) => {
    res.status(201).json(await Usuario.create(req.body, { fields: campos }))
})

// PUT substitui tudo: campo que faltar vira null e é recusado
app.put('/usuarios/:id', async (req, res) => {
    const dados = Object.fromEntries(campos.map(c => [c, req.body?.[c] ?? null]))
    res.json(await req.usuario.update(dados))
})

// PATCH altera só o que foi enviado
app.patch('/usuarios/:id', async (req, res) => {
    res.json(await req.usuario.update(req.body, { fields: campos }))
})

app.delete('/usuarios/:id', async (req, res) => {
    await req.usuario.destroy()
    res.status(204).end()
})

app.use((erro, req, res, next) => {
    if (erro.name.startsWith('Sequelize') && erro.errors) {
        return res.status(400).json({ erro: erro.errors.map(e => e.message).join(', ') })
    }
    console.error(erro)
    res.status(erro.status || 500).json({ erro: 'Não foi possível concluir a operação' })
})

sequelize.sync().then(() => {
    app.listen(3000, () => console.log('CampTaxi em http://localhost:3000'))
})

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.send('API Carona Solidária funcionando!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
