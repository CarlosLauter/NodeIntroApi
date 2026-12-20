function getProdutos(req, res) {
        
        const produtos = [
          { id: 1, nome: "Produto A", preco: 50.0 },
          { id: 2, nome: "Produto B", preco: 30.0 },
        ];
        
        res.statusCode = 200;
        res.end(JSON.stringify(produtos));
}

function createProduto(req, res) {
        let body = "";
      
      

        req.on("data", (chunk) => {
          body += chunk.toString();
        });
      
      
      
        req.on("end", () => {
          try {
            const novoProduto = JSON.parse(body); 
            novoProduto.id = Date.now(); 
      
      
           
            res.statusCode = 201;
            res.end(
              JSON.stringify({ message: "Produto criado", produto: novoProduto })
            );
          } catch (error) {
          
            res.statusCode = 400;
            res.end(JSON.stringify({ message: "Erro ao processar o produto" }));
          }
        });
  }  
      

  function updateProduto(req, res) {
      
      
        const id = req.url.split("/")[3]; 
        let body = "";
      
      
       
        req.on("data", (chunk) => {
          body += chunk.toString();
        });
      
      
      
        req.on("end", () => {
          try {
            const produtoAtualizado = JSON.parse(body); 
            produtoAtualizado.id = parseInt(id, 10); 
      
      
            
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                message: "Produto atualizado",
                produto: produtoAtualizado,
              })
            );
          } catch (error) {
            
            res.statusCode = 400;
            res.end(JSON.stringify({ message: "Erro ao processar o produto" }));
          }
        });
  }
      
      
  
  function deleteProduto(req, res) {
        const id = req.url.split("/")[3]; 
        
        res.statusCode = 200;
        res.end(JSON.stringify({ message: `Produto com ID ${id} deletado` }));
  }
  
  
  module.exports = {
        getProdutos,
        createProduto,
        updateProduto,
        deleteProduto,
  };