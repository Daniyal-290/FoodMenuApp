const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('searchInput');

let foodItems = [];

function loadData() {
    const storedData = localStorage.getItem('foodMenuData');
    const seedData = [
        {
            id: 1,
            name: "Classic Smash Burger",
            price: "12.99",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Juicy beef patty with fresh lettuce, tomato, and our secret sauce."
        },
        {
            id: 2,
            name: "Pepperoni Feast Pizza",
            price: "15.50",
            image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Crispy crust topped with mozzarella and spicy pepperoni slices."
        },
        {
            id: 3,
            name: "Avocado Toast",
            price: "10.99",
            image: "https://images.unsplash.com/photo-1588137372308-15f75323a4dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Toasted sourdough bread topped with mashed avocado and poached egg."
        },
        {
            id: 4,
            name: "Sushi Platter",
            price: "24.99",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Assorted fresh nigiri and maki rolls served with soy sauce."
        },
        {
            id: 5,
            name: "Caesar Salad",
            price: "11.50",
            image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Crisp romaine lettuce, croutons, parmesan cheese, and caesar dressing."
        },
        {
            id: 6,
            name: "Grilled Steak",
            price: "29.99",
            image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Tender ribeye steak grilled to perfection with asparagus."
        },
        {
            id: 7,
            name: "Pasta Carbonara",
            price: "16.00",
            image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Traditional Italian pasta with egg, cheese, pancetta, and black pepper."
        },
        {
            id: 8,
            name: "Chocolate Lava Cake",
            price: "8.50",
            image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Warm chocolate cake with a gooey molten center."
        },
        {
            id: 9,
            name: "Tacos Al Pastor",
            price: "13.50",
            image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Corn tortillas filled with marinated pork, pineapple, and cilantro."
        },
        {
            id: 10,
            name: "Berry Smoothie Bowl",
            price: "9.99",
            image: "https://images.unsplash.com/photo-1577805947697-b9e4d887813a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            desc: "Refreshing mixed berry smoothie topped with granola and fruits."
        }
    ];

    if (storedData) {
        const parsedData = JSON.parse(storedData);
        if (parsedData.length < 10) {
            foodItems = seedData;
            saveData();
        } else {
            foodItems = parsedData;
        }
    } else {
        foodItems = seedData;
        saveData();
    }

    renderMenu(foodItems);
}

function saveData() {
    localStorage.setItem('foodMenuData', JSON.stringify(foodItems));
}
function renderMenu(items) {
    menuGrid.innerHTML = '';

    if (items.length === 0) {
        menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #777; font-size: 1.2rem;">No food items found matching your search.</p>';
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('food-card');

        card.innerHTML = `
            <div class="card-img-container">
                <img src="${item.image}" alt="${item.name}" class="card-img" onerror="this.src='https://via.placeholder.com/300?text=No+Image'">
            </div>
            <div class="card-body">
                <div class="card-header">
                    <h3 class="food-name">${item.name}</h3>
                    <span class="food-price">$${item.price}</span>
                </div>
                <p class="food-desc">${item.desc}</p>
                <button class="btn-cart" onclick="alert('Added ${item.name} to cart!')">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const searchText = e.target.value.toLowerCase();

    const filteredItems = foodItems.filter(item => {
        return item.name.toLowerCase().includes(searchText) ||
            item.desc.toLowerCase().includes(searchText);
    });

    renderMenu(filteredItems);
});


loadData();
