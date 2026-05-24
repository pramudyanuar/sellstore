let cart = [];

let total = 0;

let promo = {
    code: '',
    type: 'percent',
    value: 0
};

function selectSize(element, containerId) {

    const container =
        document.getElementById(containerId);

    container
        .querySelectorAll('.size-chip')
        .forEach(chip =>
            chip.classList.remove('active')
        );

    element.classList.add('active');
}

function addToCart(
    nama,
    harga,
    hargaCoret,
    containerId,
    productId
) {

    const container =
        document.getElementById(containerId);

    const size =
        container
            .querySelector('.size-chip.active')
            .innerText;

    cart.push({
        nama,
        harga,
        hargaCoret,
        size,
        productId
    });

    updateUI();
}

function formatRupiah(value) {

    return 'Rp ' +
        value.toLocaleString('id-ID');
}

function getPromoDiscount(subtotal) {

    if (!promo.code || promo.value <= 0)
        return 0;

    if (promo.type === 'percent')
        return Math.floor(
            subtotal *
            (promo.value / 100)
        );

    if (promo.type === 'flat')
        return Math.min(
            promo.value,
            subtotal
        );

    return 0;
}

function updateUI() {

    const cartDiv =
        document.getElementById('miniCart');

    const displayTotal =
        document.getElementById('displayTotal');

    const subtotalValue =
        document.getElementById('subtotalValue');

    const promoValue =
        document.getElementById('promoValue');

    const finalValue =
        document.getElementById('finalValue');

    if (cart.length === 0) {

        cartDiv.innerHTML =
            '<p style="font-size:13px;color:#94a3b8;">Keranjang kosong</p>';

        displayTotal.innerText = 'Rp 0';

        subtotalValue.innerText = 'Rp 0';

        promoValue.innerText = 'Rp 0';

        finalValue.innerText = 'Rp 0';

        return;
    }

    total = cart.reduce(
        (sum, item) => sum + item.harga,
        0
    );

    const promoDiscount =
        getPromoDiscount(total);

    const finalTotal =
        Math.max(total - promoDiscount, 0);

    displayTotal.innerText =
        formatRupiah(finalTotal);

    subtotalValue.innerText =
        formatRupiah(total);

    promoValue.innerText =
        '- ' + formatRupiah(promoDiscount);

    finalValue.innerText =
        formatRupiah(finalTotal);

    cartDiv.innerHTML =
        cart.map((item, index) => `
            <div class="mini-cart-item">
                <span>
                    <b>${item.nama}</b>
                    (${item.size})
                </span>

                <span
                    style="color: var(--accent); font-weight: 700;"
                    onclick="removeItem(${index})"
                >
                    Hapus
                </span>
            </div>
        `).join('');
}

function removeItem(index) {

    cart.splice(index, 1);

    updateUI();
}

function applyPromo() {

    const input =
        document.getElementById('promoCode');

    const message =
        document.getElementById('promoMessage');

    const code =
        input.value.trim().toUpperCase();

    if (code === 'HEMAT10') {

        promo = {
            code,
            type: 'percent',
            value: 10
        };

        message.innerText =
            'Kode HEMAT10 aktif';

    } else if (code === 'WELCOME20') {

        promo = {
            code,
            type: 'percent',
            value: 20
        };

        message.innerText =
            'Kode WELCOME20 aktif';

    } else {

        promo = {
            code: '',
            type: 'percent',
            value: 0
        };

        message.innerText =
            'Kode tidak valid';
    }

    updateUI();
}

function showQRIS() {

    const nama =
        document.getElementById('nama').value;

    const alamat =
        document.getElementById('alamat').value;

    if(cart.length === 0) {
        return alert("Keranjang kosong!");
    }

    if(!nama) {
        return alert("Isi nama dulu!");
    }

    const items =
        cart.map(item =>
            `- ${item.nama} (${item.size})`
        ).join('\n');

    const total =
        document.getElementById(
            'displayTotal'
        ).innerText;

    const text = `
Halo kak saya mau order:

${items}

Total:
${total}

Nama:
${nama}

Alamat:
${alamat}
`;

    const phone = '628973848133';

    const waUrl =
        `https://wa.me/${phone}?text=${
            encodeURIComponent(text)
        }`;

    window.open(waUrl, '_blank');
}