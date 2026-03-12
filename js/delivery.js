
const pizzas = [
    { id: 1, name: 'Mussarela', desc: 'Massa artesanal, molho de tomate fresco, farta camada de mussarela derretida, azeitonas pretas e orégano.', prices: { P: 45, M: 55, G: 65 } },
    { id: 2, name: 'Calabresa ', desc: 'Molho de tomate, fatias generosas de calabresa curada, cebola em rodelas, azeitonas e orégano.', prices: { P: 48, M: 58, G: 68 } },
    { id: 3, name: 'Margherita', desc: 'Molho de tomate fresco, mussarela de búfala, folhas de manjericão fresco, parmesão e azeite extra virgem.', prices: { P: 50, M: 60, G: 72 }, img: 'https://images.unsplash.com/photo-1566454544259-f4b9f62ed84b?w=500' },
    { id: 4, name: 'Portuguesa', desc: 'Presunto, ovos cozidos, cebola, ervilha e azeitona.', prices: { P: 52, M: 65, G: 78 } },
    { id: 4, name: 'Frango com Catupiry', desc: 'Frango desfiado temperado com especiarias da casa, coberto com o autêntico requeijão Catupiry.', prices: { P: 50, M: 60, G: 72 } },
    { id: 5, name: 'Baiana', desc: 'Calabresa moída, pimenta calabresa, ovos, cebola, pimentão e um toque de parmesão ralado.', prices: { P: 55, M: 70, G: 85 } }
];

const pizzasEspeciais = [
    { id: 6, name: 'La Bella (Especial da Casa)', desc: '>Mussarela, peito de peru defumado, palmito pupunha, bacon crocante, tomate cereja e cream cheese.', prices: { P: 65, M: 80, G: 95 } },
    { id: 7, name: 'Pepperoni Artesanal', desc: 'Dobro de mussarela derretida coberta com fatias generosas de pepperoni defumado levemente picante.', prices: { P: 60, M: 75, G: 80 } },
    { id: 8, name: 'Quatro Queijos Supremo', desc: 'Mistura cremosa de mussarela, provolone, autêntico gorgonzola italiano e generoso catupiry.', prices: { P: 62, M: 78, G: 90 } },
    { id: 9, name: 'Camarão ao Pesto', desc: 'Mussarela, camarões rosa salteados no alho, tomate cereja, finalizada com molho pesto de manjericão fresco.', prices: { P: 75, M: 95, G: 115 } }
];

const bebidas = [
    { id: 101, name: 'Lata (350ml)', desc: 'Coca-Cola em Lata.', price: 7 },
    { id: 102, name: 'Lata (350ml)', desc: 'Jesus em Lata.', price: 6 },
    { id: 103, name: 'Lata (350ml)', desc: 'Guaraná Antarctica em Lata.', price: 7 },
    { id: 104, name: 'Garrafa (1L)', desc: 'Refrigerante Coca-Cola.', price: 12 },
    { id: 105, name: 'Garrafa (1L)', desc: 'Refrigerante Jesus.', price: 11 },
    { id: 106, name: 'Garrafa (1L)', desc: 'Refrigerante Guaraná Antarctica.', price: 12 },
    { id: 107, name: 'Garrafa (2L)', desc: 'Refrigerante Coca-Cola.', price: 16 },
    { id: 108, name: 'Garrafa (2L)', desc: 'Refrigerante Jesus.', price: 15 },
    { id: 109, name: 'Garrafa (2L)', desc: 'Refrigerante Guaraná Antarctica.', price: 16 },
    { id: 110, name: 'Água Mineral 500ml', desc: 'Com ou sem gás.', price: 4 },
    { id: 111, name: 'Suco de Laranja 500ml', desc: 'Natural, sem conservantes.', price: 10 },
    { id: 111, name: 'Suco de Maracujá  500ml', desc: 'Natural, sem conservantes.', price: 10 },
    { id: 111, name: 'Suco de Morango 500ml', desc: 'Natural, sem conservantes.', price: 10 }
];

let cart = [];
let orderType = 'delivery';
const selectedSizes = {};

function createProductCard(p, type) {
    if (!selectedSizes[p.id]) selectedSizes[p.id] = { size: 'M', price: p.prices.M };

    return `
                <div class="product-card">
                    <div class="product-info">
                        <h4 class="product-name">${p.name}</h4>
                        <p class="product-desc">${p.desc}</p>
                        
                        <div class="size-selector" id="size-for-${p.id}">
                            <div class="size-option ${selectedSizes[p.id].size === 'P' ? 'selected' : ''}" onclick="selectSize(${p.id}, 'P', ${p.prices.P})">
                                <span>P</span>
                                <span class="size-price">R$ ${p.prices.P}</span>
                            </div>
                            <div class="size-option ${selectedSizes[p.id].size === 'M' ? 'selected' : ''}" onclick="selectSize(${p.id}, 'M', ${p.prices.M})">
                                <span>M</span>
                                <span class="size-price">R$ ${p.prices.M}</span>
                            </div>
                            <div class="size-option ${selectedSizes[p.id].size === 'G' ? 'selected' : ''}" onclick="selectSize(${p.id}, 'G', ${p.prices.G})">
                                <span>G</span>
                                <span class="size-price">R$ ${p.prices.G}</span>
                            </div>
                        </div>

                        <button class="add-btn" onclick="addToCart(${p.id}, '${type}')">
                            <i class="fa-solid fa-plus"></i> Adicionar
                        </button>
                    </div>
                </div>
            `;
}

function renderItems() {
    // Pizzas Tradicionais
    const pizzaList = document.getElementById('pizzas-list');
    pizzaList.innerHTML = pizzas.map(p => createProductCard(p, 'pizza')).join('');

    // Pizzas Especiais
    const pizzaEspeciaisList = document.getElementById('pizzas-especiais-list');
    pizzaEspeciaisList.innerHTML = pizzasEspeciais.map(p => createProductCard(p, 'pizza-especial')).join('');

    // Bebidas
    const bebidasList = document.getElementById('bebidas-list');
    bebidasList.innerHTML = bebidas.map(b => `
                <div class="product-card">
                    <div class="product-info">
                        <h4 class="product-name">${b.name}</h4>
                        <p class="product-desc">${b.desc}</p>
                        <div class="simple-price">R$ ${b.price.toFixed(2).replace('.', ',')}</div>
                        <button class="add-btn" onclick="addToCart(${b.id}, 'bebida')">
                            <i class="fa-solid fa-plus"></i> Adicionar
                        </button>
                    </div>
                </div>
            `).join('');
}

function selectSize(pizzaId, size, price) {
    selectedSizes[pizzaId] = { size, price };
    const container = document.getElementById(`size-for-${pizzaId}`);
    const options = container.querySelectorAll('.size-option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        if (opt.querySelector('span').innerText === size) {
            opt.classList.add('selected');
        }
    });
}

function addToCart(id, type) {
    let itemToAdd;
    let cartKey;

    if (type === 'pizza' || type === 'pizza-especial') {
        const pizza = [...pizzas, ...pizzasEspeciais].find(p => p.id === id);
        const selection = selectedSizes[id];
        cartKey = `pizza-${id}-${selection.size}`;
        itemToAdd = {
            cartKey,
            id: pizza.id,
            name: pizza.name,
            size: selection.size,
            price: selection.price,
            qty: 1,
            type: 'pizza'
        };
    } else {
        const bebida = bebidas.find(b => b.id === id);
        cartKey = `bebida-${id}`;
        itemToAdd = {
            cartKey,
            id: bebida.id,
            name: bebida.name,
            size: null,
            price: bebida.price,
            qty: 1,
            type: 'bebida'
        };
    }

    const inCart = cart.find(item => item.cartKey === cartKey);
    if (inCart) {
        inCart.qty++;
    } else {
        cart.push(itemToAdd);
    }
    updateCart();
}

function changeQty(cartKey, delta) {
    const item = cart.find(i => i.cartKey === cartKey);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(i => i.cartKey !== cartKey);
    }
    updateCart();
}

function updateCart() {
    const cartList = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('cart-total-value');
    const btnFinalizar = document.getElementById('btn-finalizar');

    if (cart.length === 0) {
        cartList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Seu carrinho está vazio.</p>';
        totalDisplay.innerText = 'R$ 0,00';
        btnFinalizar.disabled = true;
        return;
    }

    btnFinalizar.disabled = false;
    let total = 0;

    cartList.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        const sizeLabel = item.size ? ` (${item.size})` : '';
        return `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <h4>${item.name}${sizeLabel}</h4>
                            <span>R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</span>
                        </div>
                        <div class="cart-controls">
                            <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', -1)">-</button>
                            <span>${item.qty}</span>
                            <button type="button" class="qty-btn" onclick="changeQty('${item.cartKey}', 1)">+</button>
                        </div>
                    </div>
                `;
    }).join('');

    totalDisplay.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Tipo de Pedido
const tabs = document.querySelectorAll('.type-tab');
const addrFields = document.getElementById('address-fields');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        orderType = tab.dataset.type;
        addrFields.style.display = orderType === 'retirada' ? 'none' : 'block';

        if (orderType === 'retirada') {
            document.getElementById('cust-street').required = false;
            document.getElementById('cust-number').required = false;
            document.getElementById('cust-bairro').required = false;
        } else {
            document.getElementById('cust-street').required = true;
            document.getElementById('cust-number').required = true;
            document.getElementById('cust-bairro').required = true;
        }
    });
});

// Troco
document.getElementById('pay-method').addEventListener('change', (e) => {
    document.getElementById('troco-field').classList.toggle('hidden', e.target.value !== 'Dinheiro');
});

// Botão Voltar ao Topo
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Finalizar
document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();

    let msg = `*PEDIDO LA BELLA*%0A%0A`;
    msg += `*Cliente:* ${document.getElementById('cust-name').value}%0A`;
    msg += `*WhatsApp:* ${document.getElementById('cust-phone').value}%0A`;
    msg += `*Tipo:* ${orderType.toUpperCase()}%0A%0A`;

    if (orderType === 'delivery') {
        msg += `*Endereço:* ${document.getElementById('cust-street').value}, ${document.getElementById('cust-number').value} - ${document.getElementById('cust-bairro').value}%0A%0A`;
    }

    msg += `*Itens:*%0A`;
    cart.forEach(i => {
        const sl = i.size ? ` (${i.size})` : '';
        msg += `- ${i.qty}x ${i.name}${sl} - R$ ${(i.price * i.qty).toFixed(2)}%0A`;
    });

    if (document.getElementById('order-obs').value) {
        msg += `%0A*Obs:* ${document.getElementById('order-obs').value}%0A`;
    }

    msg += `%0A*Total:* ${document.getElementById('cart-total-value').innerText}%0A`;
    msg += `*Pagamento:* ${document.getElementById('pay-method').value}`;

    if (document.getElementById('pay-method').value === 'Dinheiro' && document.getElementById('troco-value').value) {
        msg += `%0A*Troco para:* R$ ${document.getElementById('troco-value').value}`;
    }

    document.getElementById('success-modal').classList.add('active');
    setTimeout(() => {
        window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
        document.getElementById('success-modal').classList.remove('active');
    }, 2000);
});

window.onload = renderItems;