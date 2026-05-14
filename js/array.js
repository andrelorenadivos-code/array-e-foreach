const itensRemovidos = [];
const carrinho = ['Notebook', 'Teclado', 'Mouse', 'Monitor', 'Celular'];
console.table(carrinho);

// inserir um novo valor no inicio do array
carrinho.unshift('Tablet');
console.table(carrinho);

// excluir o primeiro valor do array (cuidado - não dá pra recuperar)
itensRemovidos.push(carrinho.shift());
console.table(itensRemovidos);
carrinho.shift();
console.table(carrinho);

// inserir um novo valor no fim do array
carrinho.push('Tablet');
console.table(carrinho);

// excluir o ultimo valor do array (cuidado - não dá pra recuperar)
carrinho.pop();
console.table(carrinho);

// splice - ele faz as duas coisas, inserir e incluir
// vamos excluir dois produtos partindo do indice 1
carrinho.splice(1, 2);
console.table(carrinho);

// inserir 2 produtos usando o splice partindo do indice 1
carrinho.splice(1, 0, 'Teclado', 'Mouse', 'TV', 'Projetor');
console.table(carrinho);

//removendo um indice do meio - no caso aqui o 4
itensRemovidos.push(carrinho.splice(4,1).join());
console.table(itensRemovidos);
console.table(carrinho);


console.log(itensRemovidos[1]);
itensRemovidos[1] = 'fone';
console.table(itensRemovidos);      

// montando a lista com array carrinho
const idCarrinho = document.querySelector('#carrinho');

 //  ordenando array
    carrinho.sort();
    


carrinho.forEach(item => {
    idCarrinho.innerHTML += `
    <li>${item}</li>
    `   
})

// mostrando os itens excluidos
const idExcluidos = document.querySelector('#excluidos');
itensRemovidos.forEach(item => {
    idExcluidos.innerHTML += `
    <li>${item}</li>
    `
})

// mostrando quantos itens tem no carrinho
document.querySelector('#totalItens').textContent = `total de itens: ${carrinho.length}`;
