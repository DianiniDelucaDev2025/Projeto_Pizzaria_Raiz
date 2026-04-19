const pizzas = [
    { id: 1, name: 'Calabresa Raiz', priceM: 35, priceG: 45, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400', desc: 'Mussarela, calabresa e cebola roxa.' },
    { id: 2, name: 'Frango Catupiry', priceM: 38, priceG: 48, img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400', desc: 'Frango desfiado com o autêntico Catupiry.' },
    { id: 3, name: 'Chocolate Morango', priceM: 40, priceG: 50, img: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=400', desc: 'Chocolate ao leite com morangos frescos.' },
    { id: 4, name: 'Romeu e Julieta', priceM: 35, priceG: 45, img: 'https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=400', desc: 'Mussarela com goiabada cascão cremosa.' }
];

let cart = [];

function renderPizzas() {
    const list = document.getElementById('pizza-list');
    list.innerHTML = pizzas.map(p => `
        <div class="pizza-item">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p style="padding:0 15px; font-size:0.9rem; color:#666">${p.desc}</p>
            <div class="options">
                <select id="size-${p.id}">
                    <option value="M">Média - R$ ${p.priceM}</option>
                    <option value="G">Grande - R$ ${p.priceG}</option>
                </select>
                <select id="edge-${p.id}">
                    <option value="0">Sem Borda</option>
                    <option value="5">Borda Catupiry (+R$ 5)</option>
                    <option value="7">Borda Chocolate (+R$ 7)</option>
                </select>
                <input type="number" id="qty-${p.id}" value="1" min="1">
            </div>
            <button onclick="addToCart(${p.id})">Adicionar ao Carrinho</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const p = pizzas.find(i => i.id === id);
    const size = document.getElementById(`size-${id}`).value;
    const edge = parseFloat(document.getElementById(`edge-${id}`).value);
    const qty = parseInt(document.getElementById(`qty-${id}`).value);
    const base = size === 'M' ? p.priceM : p.priceG;

    cart.push({
        name: p.name,
        size: size === 'M' ? 'Média' : 'Grande',
        qty: qty,
        price: (base + edge) * qty
    });
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    let total = 0;
    document.getElementById('cart-items').innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="cart-line">
                <span><strong>${item.qty}x</strong> ${item.name} (${item.size})</span>
                <span>R$ ${item.price.toFixed(2)} <button class="btn-remove" onclick="removeFromCart(${index})">X</button></span>
            </div>`;
    }).join('');
    document.getElementById('cart-total').innerText = total.toFixed(2);
}

function atualizarMapa() {
    const rua = document.getElementById('street').value;
    const num = document.getElementById('number').value;
    const bairro = document.getElementById('neighborhood').value;
    const cidade = document.getElementById('city').value;

    // Se os campos estiverem vazios, mostra o estado de Santa Catarina como padrão
    let busca = "Santa Catarina, Brasil";
    if (rua && bairro) {
        busca = `${rua}, ${num}, ${bairro}, ${cidade}, SC, Brasil`;
    }

    const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(busca)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    document.getElementById('google-map').src = mapUrl;
}

function toggleCart() {
    const m = document.getElementById('cart-modal');
    m.style.display = (m.style.display === 'flex') ? 'none' : 'flex';
}

function finishOrder() {
    if (cart.length === 0) return alert("Seu carrinho está vazio!");
    const tel = document.getElementById('phone').value;
    const rua = document.getElementById('street').value;
    if (!tel || !rua) return alert("Por favor, preencha telefone e endereço!");

    const resumo = cart.map(i => `*${i.qty}x* ${i.name} (${i.size})`).join('%0A');
    const total = document.getElementById('cart-total').innerText;
    const endereco = `${rua}, ${document.getElementById('number').value} - ${document.getElementById('neighborhood').value}, ${document.getElementById('city').value}`;
    
    const texto = `🍕 *NOVO PEDIDO - PIZZARIA RAIZ* 🍕%0A%0A*Itens:*%0A${resumo}%0A%0A*Total:* R$ ${total}%0A*Entrega:* ${endereco}%0A*Pagamento:* ${document.getElementById('payment-method').value}%0A*WhatsApp Cliente:* ${tel}`;
    
    window.open(`https://wa.me/?text=${texto}`, '_blank');
}

// Inicializa o mapa padrão de SC ao carregar
window.onload = () => {
    renderPizzas();
    atualizarMapa();
};