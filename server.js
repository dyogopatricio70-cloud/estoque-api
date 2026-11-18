require('dotenv').config();
const loggerMiddleware = require('./src/middleware/logger')
const valorProdutoMiddleware = require('./src/middleware/valorProduto')
const valorDobradoMiddleware = require('./src/middleware/valorDobrado')
const express = require ('express');
const app = express();
const port = 3000;

//middleware to formatar o body para json
app.use(express.json());
//para formatar os dados do formulário (x-www-form-uelencoded)
app.use(express.urlencoded({extended: true }));

app.use(loggerMiddleware)
app.use(valorProdutoMiddleware)
app.use(valorDobradoMiddleware)

app.get('/', function(req,res){
    res.send('Bem vindo!')
});

app.post('/produtos' , (req,res) => {
    let produto = req.body

    res.send(`o produto foi criado! Nome: ${produto.nome}, valor: ${produto.preco}`)
    res.send('o produto foi criado!')
})

app.put('/produtos/:id', (req,res) => {
    let id = req.params.id
    res.send(`o produto ${id} foi alterado!`)

})

app.delete('/produtos/:id', (req,res) => {
    let id = req.params.id
    res.send(`o produto ${id} foi deletado`)
})

app.listen(port, function (){
    console.log('servidor rodando na porta' + port)
})