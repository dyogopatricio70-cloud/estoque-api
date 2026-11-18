const logger = function (req,res,next) {
    console.log(`uma requisição foi feita: body: ${req.body.nome}, params: ${req.params.id}`);
    next()
}



module.exports = logger