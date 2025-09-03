
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(cors());
app.use(bodyParser.json());

const authRoutes = require('./routes/auth');
const alunosRoutes = require('./routes/alunos');
const turmasRoutes = require('./routes/turmas');
const presencasRoutes = require('./routes/presencas');

app.use('/api/auth', authRoutes);
app.use('/api/alunos', alunosRoutes);
app.use('/api/turmas', turmasRoutes);
app.use('/api/presencas', presencasRoutes);

app.listen(3008, () => console.log('Backend rodando na porta 3008'));
