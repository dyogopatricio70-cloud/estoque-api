
import dotenv from 'dotenv';
dotenv.config();




import {valorProdutoMiddleware,loggerMiddleware} from './src/middleware/index.js'
import express, {json, urlencoded} from 'express';
const app = express();
const port = 3000; 

app.use(express.json());

app.use(urlencoded({ extended: true }))

app.use(loggerMiddleware)

app.get('/', function (req,res){
    res.send('bem vindo')

});

app.post('/produtos', (req,res) => {
    let produto = req.body

})
   
app.put ('/produtos/:id',(req,res) => {
    let id = req.params.id
res.status(201).json({
    "status": "criado",
    "codigo": 201

    res.send(` O produto ${id} foi alterado!`)
    })

})

app.delete('/produtos/:id',(req,res) => {
    let id = req.params.id
    res.send(`O produto ${id} foi deletado!`)
})

app.listen(port, function(){
    console.log('Servidor rodando na porta'  + port)
})