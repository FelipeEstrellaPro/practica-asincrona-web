const btnCargar = document.getElementById('btnCargar');
const mensaje = document.getElementById('mensaje');
const listaProductos = document.getElementById('listaProductos');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const loader = document.getElementById('loader');
const sinResultados = document.getElementById('sinResultados');
const formAgregarProducto = document.getElementById('formAgregarProducto');

let allProducts = [];

btnCargar.addEventListener('click', cargarProductos);
searchInput.addEventListener('input', renderProductos);
categoryFilter.addEventListener('change', renderProductos);
formAgregarProducto.addEventListener('submit', agregarProducto);

async function cargarProductos() {
    mensaje.textContent = '';
    listaProductos.innerHTML = '';
    sinResultados.style.display = 'none';
    loader.style.display = 'flex';

    try {
        const respuesta = await fetch('/api/productos');

        if (!respuesta.ok) {
            throw new Error('No se pudo obtener la información');
        }

        allProducts = await respuesta.json();
        mensaje.textContent = 'Productos cargados correctamente';
        
        renderProductos();

    } catch (error) {
        mensaje.textContent = 'Ocurrió un error al cargar los productos';
        console.error(error);
    } finally {
        loader.style.display = 'none';
        setTimeout(() => { if (mensaje.textContent === 'Productos cargados correctamente') mensaje.textContent = ''; }, 3000);
    }
}

function renderProductos() {
    listaProductos.innerHTML = '';
    const query = searchInput.value.toLowerCase();
    const categoria = categoryFilter.value;

    const filtrados = allProducts.filter(producto => {
        const matchName = producto.nombre.toLowerCase().includes(query);
        const matchCategory = categoria === 'Todas' || producto.categoria === categoria;
        return matchName && matchCategory;
    });

    if (filtrados.length === 0 && allProducts.length > 0) {
        sinResultados.style.display = 'block';
    } else {
        sinResultados.style.display = 'none';
        filtrados.forEach(producto => {
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('tarjeta');

            tarjeta.innerHTML = `
                <h3>${producto.nombre}</h3>
                <p><strong>Precio:</strong> $${producto.precio}</p>
                <p><strong>Categoría:</strong> ${producto.categoria}</p>
            `;

            listaProductos.appendChild(tarjeta);
        });
    }
}

async function agregarProducto(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombreProducto').value;
    const precio = document.getElementById('precioProducto').value;
    const categoria = document.getElementById('categoriaProducto').value;
    
    loader.style.display = 'flex';
    mensaje.textContent = '';
    
    try {
        const respuesta = await fetch('/api/productos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre, precio, categoria })
        });
        
        if (!respuesta.ok) throw new Error('Error al guardar el producto');
        
        const nuevoProducto = await respuesta.json();
        allProducts.push(nuevoProducto);
        
        mensaje.textContent = 'Producto agregado exitosamente';
        formAgregarProducto.reset();
        renderProductos();
        
    } catch (error) {
        mensaje.textContent = 'Ocurrió un error al agregar el producto';
        console.error(error);
    } finally {
        loader.style.display = 'none';
        setTimeout(() => { if (mensaje.textContent === 'Producto agregado exitosamente') mensaje.textContent = ''; }, 3000);
    }
}

// Cargar productos al inicio automáticamente para mejorar UX
cargarProductos();