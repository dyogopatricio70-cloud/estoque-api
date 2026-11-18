const valorDobrado = function (req,res,next) {
    let preco = req.body.preco
    let valorDobrado = preco * 2
    req.body.preco = valorDobrado 
    next()
    }

module.exports = valorDobrado