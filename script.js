// Arreglo para guardar los productos del carrito
let carrito = [];

// Función para abrir y cerrar el carrito
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

// Función para agregar un producto
function agregarAlCarrito(nombre, precio) {
    // Agregamos el producto al arreglo
    carrito.push({ nombre, precio });
    
    // Actualizamos lo que ve el usuario
    actualizarCarritoUI();
    
    // Abrimos el carrito automáticamente para que vea que se agregó
    const sidebar = document.getElementById('cart-sidebar');
    if(!sidebar.classList.contains('open')){
        toggleCart();
    }
}

// Función para eliminar un producto del carrito
function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarritoUI();
}

// Función que actualiza los textos y suma total en la página
function actualizarCarritoUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    // Limpiamos el contenedor
    cartItemsContainer.innerHTML = '';
    
    let total = 0;
    
    // Recorremos el carrito para mostrar cada elemento
    carrito.forEach((item, index) => {
        total += item.precio;
        
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <span>${item.nombre}</span>
            <span>$${item.precio.toFixed(2)}</span>
            <button onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:red; cursor:pointer;">X</button>
        `;
        cartItemsContainer.appendChild(div);
    });
    
    // Actualizamos contadores y totales
    cartCount.innerText = carrito.length;
    cartTotal.innerText = total.toFixed(2);
}

// Función de simulación de pago
function pagar() {
    if (carrito.length === 0) {
        alert("El carrito está vacío. ¡Agrega unos productos de Pelonchas primero!");
    } else {
        alert("¡Gracias por tu compra en Pelonchas no enviaremos nada.");
        carrito = []; // Vaciamos el carrito
        actualizarCarritoUI();
        toggleCart(); // Cerramos el carrito
    }
}