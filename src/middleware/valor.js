const valor = function (req,res,next) {
    let preco = req.body.preco

     if (preco > 0) {
        next()
     } 


     res.send('não autorizado')
     res.send(`${req.params.id} + ${req.params.id}  `)
}

module.exports = valor