let carrinho = [];
let totalCompra = 0;

const imagensProdutos = {
    sobremesa: "sobr1.jpg",
    caseirinho: "cas1.jpg",
    festa: "cas2.jpg",
    paes: "pao1.jpg"
};

window.onload = () => {
    setTimeout(() => { 
        const modal = document.getElementById('promo-modal');
        if(modal) modal.style.display = 'block'; 
    }, 1000);
    renderizarCatalogo();
};

function fecharModal() { document.getElementById('promo-modal').style.display = 'none'; }

function gerarCardHTML(nome, preco, arquivoImagem) {
    return `
        <div class="card">
            <img src="img/${arquivoImagem}" alt="${nome}" class="product-img">
            <h4>${nome}</h4>
            <span class="price">R$ ${preco.toFixed(2).replace('.', ',')}</span>
            <div class="qty-container">
                <label>Qtd: </label>
                <input type="number" value="1" min="1" class="qty-input">
            </div>
            <button class="action-btn" onclick="adicionarAoCarrinho('${nome}', ${preco}, this)">Adicionar</button>
        </div>`;
}

function renderizarCatalogo() {
    const grids = {
        'grid-sobremesas': { nome: 'Sobremesa', preco: 15, img: imagensProdutos.sobremesa, qtd: 4 },
        'grid-caseirinhos': { nome: 'Caseirinho', preco: 25, img: imagensProdutos.caseirinho, qtd: 3 },
        'grid-festa': { nome: 'Bolo Festa', preco: 120, img: imagensProdutos.festa, qtd: 3 },
        'grid-paes': { nome: 'Pão Artesanal', preco: 12, img: imagensProdutos.paes, qtd: 3 }
    };
    for (let id in grids) {
        const container = document.getElementById(id);
        if (container) {
            for (let i = 1; i <= grids[id].qtd; i++) {
                container.innerHTML += gerarCardHTML(`${grids[id].nome} ${i}`, grids[id].preco, grids[id].img);
            }
        }
    }
}

function adicionarAoCarrinho(nome, preco, botao) {
    const quantidadeInput = botao.parentElement.querySelector('.qty-input');
    const quantidade = parseInt(quantidadeInput.value);
    if (quantidade <= 0) return;
    const subtotal = preco * quantidade;
    carrinho.push({ nome, preco, quantidade });
    totalCompra += subtotal;
    document.getElementById('cart-count').innerText = carrinho.length;
    document.getElementById('cart-total').innerText = totalCompra.toFixed(2).replace('.', ',');
    botao.innerText = "✓ Adicionado";
    botao.style.background = "#27ae60";
    setTimeout(() => { 
        botao.innerText = "Adicionar"; 
        botao.style.background = "#e67e22";
    }, 800);
}

async function buscarCep() {
    const input = document.getElementById('cep-input');
    const cep = input.value.replace(/\D/g, '');
    if (cep.length !== 8) { alert("Digite um CEP válido."); return; }
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await response.json();
        if(dados.erro) throw new Error();
        const freteFixo = 12.00; 
        document.getElementById('shipping-result').innerHTML = `
            <p style="font-size:0.9rem">Entrega para: ${dados.logradouro}</p>
            <p>Frete: <strong>R$ ${freteFixo.toFixed(2).replace('.', ',')}</strong></p>
        `;
    } catch (e) { alert("CEP não encontrado."); }
}

function finalizarCompra() {
    if (carrinho.length === 0) return alert("O carrinho está vazio!");
    let mensagem = "🍰 *Novo Pedido - Confeitaria Sublime*\n\n";
    carrinho.forEach(item => {
        mensagem += `• ${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
    });
    mensagem += `\n*Total:* R$ ${totalCompra.toFixed(2).replace('.', ',')}`;
    
    // Troque o número abaixo pelo seu
    const link = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;
    window.open(link, '_blank');
}