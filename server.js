require('dotenv').config();
const loggerMiddleware = require('./src/middleware/logger')
const valorMiddleware = require('./src/middleware/valor')
const express = require('express');
const app = express();
const port = 3000; 

app.use(express.json());

app.use(express.urlencoded({ extended: true }))

app.use(loggerMiddleware)
app.use(valorMiddleware)
app.get('/', function (req,res){
    res.send('bem vindo')

});



app.put ('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.send(` O produto ${id} foi alterado!`)
})

app.delete('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.send(`O produto ${id} foi deletado!`)
})

app.listen(port, function(){
    console.log('Servidor rodando na porta'  + port)
})