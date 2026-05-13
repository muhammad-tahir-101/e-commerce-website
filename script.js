const checkoutBtn =
    document.querySelector('.checkout-btn');

const checkoutModal =
    document.querySelector('.checkout-modal');

const checkoutClose =
    document.querySelector('.checkout-close');

const checkoutItems =
    document.querySelector('.checkout-items');

const checkoutTotal =
    document.querySelector('.checkout-total');

const placeOrderBtn =
    document.querySelector('.place-order-btn');


const headerMenuToggle = document.querySelector('.header_menu-toggle');
    const headerMenus = document.querySelector('.header-menus');

   headerMenuToggle.addEventListener('click', () => {
    headerMenus.classList.toggle('active');
   })

 const cartButtons = document.querySelectorAll(
    '.section-menus_card-button--buy'
);

const cartItemsContainer =
    document.querySelector('.cart-items');

const cartTotal =
    document.querySelector('.cart-total');

const cartCount =
    document.querySelector('.cart-count');

const cart =
    document.querySelector('.cart');

const headerCart =
    document.querySelector('.header-cart');

const cartClose =
    document.querySelector('.cart-close');

let cartItems = [];



// OPEN CART
headerCart.addEventListener('click', () => {
    cart.classList.add('active');
});

// CLOSE CART
cartClose.addEventListener('click', () => {
    cart.classList.remove('active');
});



// ADD TO CART
cartButtons.forEach(button => {

    button.addEventListener('click', () => {

        const card =
            button.closest('.section-menus_card');

        const product = {
            id: card.dataset.name,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.dataset.image,
            quantity: 1
        };

        addToCart(product);

    });

});



// ADD PRODUCT FUNCTION
function addToCart(product){

    const existingProduct =
        cartItems.find(item => item.id === product.id);

    if(existingProduct){

        existingProduct.quantity++;

    }else{

        cartItems.push(product);

    }

    updateCart();

}



// UPDATE CART UI
function updateCart(){

    renderCartItems();

    updateTotal();

    updateCartCount();

    saveCart();


}



// RENDER ITEMS
function renderCartItems(){

    cartItemsContainer.innerHTML = '';

    if(cartItems.length === 0){

        cartItemsContainer.innerHTML =
        `<p>Your cart is empty</p>`;

        return;
    }

    cartItems.forEach(item => {

        const cartItem = document.createElement('div');

        cartItem.classList.add('cart-item');

        cartItem.innerHTML = `
        
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4 class="cart-item-title">
                    ${item.name}
                </h4>

                <p class="cart-item-price">
                    $${item.price}
                </p>

                <div class="cart-item-actions">

                    <button 
                    class="quantity-btn decrease-btn"
                    data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button 
                    class="quantity-btn increase-btn"
                    data-id="${item.id}">
                        +
                    </button>

                    <button 
                    class="remove-btn"
                    data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>

        `;

        cartItemsContainer.appendChild(cartItem);

    });

    addCartActions();

}



// CART ACTIONS
function addCartActions(){

    const increaseButtons =
        document.querySelectorAll('.increase-btn');

    const decreaseButtons =
        document.querySelectorAll('.decrease-btn');

    const removeButtons =
        document.querySelectorAll('.remove-btn');



    increaseButtons.forEach(button => {

        button.addEventListener('click', () => {

            const product =
                cartItems.find(
                    item => item.id === button.dataset.id
                );

            product.quantity++;

            updateCart();

        });

    });



    decreaseButtons.forEach(button => {

        button.addEventListener('click', () => {

            const product =
                cartItems.find(
                    item => item.id === button.dataset.id
                );

            if(product.quantity > 1){

                product.quantity--;

            }else{

                cartItems =
                    cartItems.filter(
                        item => item.id !== product.id
                    );

            }

            updateCart();

        });

    });



    removeButtons.forEach(button => {

        button.addEventListener('click', () => {

            cartItems =
                cartItems.filter(
                    item => item.id !== button.dataset.id
                );

            updateCart();

        });

    });

}



// TOTAL PRICE
function updateTotal(){

    const total =
        cartItems.reduce((sum, item) => {

            return sum + item.price * item.quantity;

        }, 0);

    cartTotal.textContent = total.toFixed(2);

}



// CART COUNT
function updateCartCount(){

    const totalItems =
        cartItems.reduce((sum, item) => {

            return sum + item.quantity;

        }, 0);

    cartCount.textContent = totalItems;

}

// SAVE CART
function saveCart(){

    localStorage.setItem(
        'restaurantCart',
        JSON.stringify(cartItems)
    );

}



// LOAD CART
function loadCart(){

    const savedCart =
        localStorage.getItem('restaurantCart');

    if(savedCart){

        cartItems = JSON.parse(savedCart);

        updateCart();

    }

}

// OPEN CHECKOUT
checkoutBtn.addEventListener('click', () => {

    renderCheckoutItems();

    checkoutModal.classList.add('active');

});



// CLOSE CHECKOUT
checkoutClose.addEventListener('click', () => {

    checkoutModal.classList.remove('active');

});



// RENDER CHECKOUT ITEMS
function renderCheckoutItems(){

    checkoutItems.innerHTML = '';

    cartItems.forEach(item => {

        checkoutItems.innerHTML += `
        
            <div class="checkout-item">

                <span>
                    ${item.name}
                    x${item.quantity}
                </span>

                <span>
                    $${(
                        item.price * item.quantity
                    ).toFixed(2)}
                </span>

            </div>

        `;

    });

    checkoutTotal.textContent =
        cartTotal.textContent;

}

placeOrderBtn.addEventListener('click', () => {

    alert('Order placed successfully!');

    cartItems = [];

    updateCart();

    checkoutModal.classList.remove('active');

    cart.classList.remove('active');

});

loadCart();