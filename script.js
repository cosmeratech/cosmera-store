document.addEventListener('DOMContentLoaded', () => {
    const itemsContainer = document.getElementById('items-container');
    const tabs = document.querySelectorAll('.tab');
    const selectedItemsContainer = document.getElementById('selected-items-container');
    const totalVolumeElement = document.getElementById('total-volume');
    const selectedCountElement = document.getElementById('selected-count');
    const noItemsMessage = document.getElementById('no-items-message');
    const storageDisplay = document.querySelector('.storage-container');
    const countryToggle = document.getElementById('country-toggle');
    const flagImg = document.getElementById('flag-img');
    const countryName = document.getElementById('country-name');

    let currentCountry = 'france';

    const itemsData = {
        france: {
            electronics: [
                { name: 'Laptop', volume: 0.5, imgSrc: 'laptop.png' },
                // { name: 'Chair', volume: 0.2, imgSrc: './public/chair.png' }
            ],
            commercial: [
                { name: 'POS machine', volume: 0.6, imgSrc: 'posMachine.png' },
                // { name: 'Flower Pot', volume: 0.1, imgSrc: 'flowerpot.png' }
            ],
            other: []
        },
        china: {
            electronics: [
                { name: 'CCTV Camera', volume: 0.7, imgSrc: 'cctv.png' },
                // { name: 'Lamp', volume: 0.15, imgSrc: 'lamp.png' }
            ],
            commercial: [
                { name: 'Printer', volume: 0.9, imgSrc: 'printer.png' },
                // { name: 'Fountain', volume: 0.8, imgSrc: 'fountain.png' }
            ],
            other: []
        }
    };

    const storageData = {
        france: [{ maxVolume: 2, name: 'Small Container' }, { maxVolume: 5, name: 'Medium Container' }],
        china: [{ maxVolume: 2, name: 'Small Container' }, { maxVolume: 5, name: 'Medium Container' }]
    };

    const selectedItems = {};

    function loadItems(tabName) {
        itemsContainer.innerHTML = '';
        const items = itemsData[currentCountry][tabName];
        items.forEach(item => {
            const el = document.createElement('div');
            el.classList.add('item');
            el.innerHTML = `
                <img src="${item.imgSrc}" alt="${item.name}">
                <div>${item.name}</div>
                <div class="quantity-controls">
                    <button class="decrease">-</button>
                    <span class="quantity">${selectedItems[item.name]?.quantity || 0}</span>
                    <button class="increase">+</button>
                </div>
            `;
            itemsContainer.appendChild(el);

            const increase = el.querySelector('.increase');
            const decrease = el.querySelector('.decrease');
            const quantityEl = el.querySelector('.quantity');

            increase.addEventListener('click', () => {
                let q = parseInt(quantityEl.textContent) + 1;
                quantityEl.textContent = q;
                updateSelectedItems(item, q);
            });

            decrease.addEventListener('click', () => {
                let q = parseInt(quantityEl.textContent) - 1;
                if (q < 0) q = 0;
                quantityEl.textContent = q;
                updateSelectedItems(item, q);
            });
        });
    }

    function updateSelectedItems(item, quantity) {
        if (quantity > 0) selectedItems[item.name] = { ...item, quantity };
        else delete selectedItems[item.name];
        renderSelectedItems();
        updateTotalVolume();
    }

    function renderSelectedItems() {
        selectedItemsContainer.innerHTML = '';
        Object.values(selectedItems).forEach(item => {
            const el = document.createElement('div');
            el.textContent = `${item.name} (${item.quantity})`;
            selectedItemsContainer.appendChild(el);
        });
        selectedCountElement.textContent = Object.keys(selectedItems).length;
        toggleNoItemsMessage();
    }

    function updateTotalVolume() {
        let total = 0;
        Object.values(selectedItems).forEach(i => total += i.quantity * i.volume);
        totalVolumeElement.textContent = total.toFixed(2);
        displayStorage(total);
    }

    function displayStorage(total) {
        let containers = storageData[currentCountry];
        let info = '';
        for (let c of containers) {
            if (total <= c.maxVolume) {
                info = `<p>Use: ${c.name}</p>`;
                break;
            }
        }
        if (!info) info = `<p style="color:red;">Multiple containers needed</p>`;
        storageDisplay.innerHTML = info;
    }

    function toggleNoItemsMessage() {
        if (Object.keys(selectedItems).length) noItemsMessage.classList.remove('hidden');
        else noItemsMessage.classList.add('hidden');
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const tabName = this.getAttribute('data-tab');
            loadItems(tabName);
        });
    });

    countryToggle.addEventListener('change', () => {
        if (countryToggle.checked) {
            currentCountry = 'china';
            flagImg.src = 'china.jpg';
            countryName.textContent = 'China';
        } else {
            currentCountry = 'france';
            flagImg.src = 'france.jpg';
            countryName.textContent = 'France';
        }
        const activeTab = document.querySelector('.tab.active');
        loadItems(activeTab.getAttribute('data-tab'));
        updateTotalVolume();
    });

    // Init
    loadItems('electronics');
    updateTotalVolume();
});