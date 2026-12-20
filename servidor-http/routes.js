const { getProdutos, createProduto, updateProduto, deleteProduto} = require('./controllers/produtosController');

function handleRequest(req, res) {

    res.setHeader('Content-Type', 'application/json');
    const routKey = `${req.method} ${req.url}`;

    switch (true) {
        case routKey === 'GET /api/produtos':
            getProdutos(req, res);
            break;
    }
}