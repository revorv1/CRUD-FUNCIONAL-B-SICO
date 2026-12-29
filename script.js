
const botao = document.getElementById('botao');
botao.addEventListener('click', cadastrarProduto);
const listaProdutos = document.getElementById('listaProdutos');
const inputNomeProduto = document.getElementById('nomeProduto');
const inputPrecoProduto = document.getElementById('precoProduto');
const produtos = JSON.parse(localStorage.getItem('produtos')) || [];
function renderizarProdutos() {
    listaProdutos.innerHTML = '';
    produtos.forEach((produto, indice) => {
        const itemProduto = document.createElement('li');
        const buttonRemover = document.createElement('button');
        buttonRemover.className = 'botao-remover';
        buttonRemover.textContent = 'Remover';
        buttonRemover.addEventListener('click', () => {
            removerProduto(indice)
        });
        const spanTexto = document.createElement('span');
        spanTexto.textContent = `Nome do Produto: ${produto.nome}, Preço do Produto: ${produto.preco}`;
        itemProduto.appendChild(spanTexto);
        itemProduto.appendChild(buttonRemover);
        listaProdutos.appendChild(itemProduto);
    });
}


function cadastrarProduto() {
    const nomeProduto = inputNomeProduto.value;
    const precoProduto = inputPrecoProduto.value;
    if (nomeProduto === '' || precoProduto === '') {
        alert('Por favor, preencha todos os campos antes de cadastrar o produto.');
        return;
    }
    produtos.push({ nome: nomeProduto, preco: precoProduto });
    localStorage.setItem('produtos', JSON.stringify(produtos));
    renderizarProdutos();
    inputNomeProduto.value = '';
    inputPrecoProduto.value = '';
}
function removerProduto(indice) {
    produtos.splice(indice, 1);
    localStorage.setItem('produtos', JSON.stringify(produtos));
    renderizarProdutos();
}
renderizarProdutos();