# Práctica: Presentación asíncrona de información en un sitio web

📚 **Asignatura:** Desarrollo Web Profesional
📦 **Unidad:** II – Sitios Web Dinámicos
🧑‍💻 **Tema:** Presentación asíncrona de información

---

## 🚀 Mejoras Implementadas
Además de los requisitos iniciales, en este proyecto se implementaron las siguientes 5 mejoras funcionales:
1. **🔎 Buscador de productos**: Búsqueda en tiempo real mediante un campo de texto interactivo.
2. **🗂 Filtro por categoría**: Menú desplegable para seleccionar categorías (Tecnología, Accesorios, Audio).
3. **⏳ Animación de carga**: Spinner visual durante las peticiones asíncronas (`fetch`).
4. **❌ Mensaje "sin resultados"**: Manejo avanzado del frontend en caso de que un filtro o búsqueda quede vacía.
5. **➕ Formulario para agregar productos**: Creación de una ruta `POST` asíncrona y actualización dinámica de la lista al agregar.

---

## 📈 Explicación Breve del Flujo Asíncrono

El flujo asíncrono implementado en este proyecto permite actualizar la información de la página en tiempo real sin tener que recargar por completo el navegador web.
1. **El Cliente (Frontend)** detecta un evento (como presionar el botón de cargar, escribir en el buscador o enviar un formulario).
2. **La petición HTTP** se lanza en segundo plano usando **Fetch API** (con `async/await`) enviando una solicitud a nuestro servidor (Node/Express).
3. **Mientras el Servidor (Backend)** procesa la respuesta (simulada aquí con un `setTimeout`), la web sigue siendo utilizable y además se muestra una **animación de carga (spinner)** garantizando la visibilidad del proceso actual para el usuario.
4. **El Servidor responde** con la información en formato **JSON**.
5. **El Cliente (Frontend)** recibe el JSON y procesa los datos, leyendo cada objeto del arreglo recibido y modificando dinámicamente el **DOM** para inyectar tarjetas de productos HTML u ocultarlas en caso de una búsqueda, terminando de ocultar el spinner de "cargando".

---

## 🧪 Respuestas a las Actividades de Investigación

### Actividad 1

- **¿Qué significa una petición asíncrona?**
  Es una solicitud de datos que se realiza en un "segundo plano" mientras el resto del código del programa y de la interfaz del usuario continúa ejecutándose y no se congela por tener que esperar a que el servidor entregue la información de inmediato.
  
- **¿Qué ventajas tiene frente a recargar la página?**
  1. **Mayor velocidad:** Solo se cargan o renderizan de la red los datos específicos, no el HTML/CSS/Imágenes completas del portal web.
  2. **Mejor experiencia de usuario (UX):** La interfaz se nota mucho más fluida, ininterrumpida y dinámica en lugar de sufrir "pantallazos en blanco" con cada interacción de la red.
  3. **Menor carga de recursos:** Menos consumo de red para servidor y operadora de internet del dispositivo cliente.

### Actividad 2

- **Fetch API:**
  Es una interfaz y herramienta moderna proveída nativamente por los navegadores web basada en **Promesas** (`Promises`) que nos permite hacer peticiones HTTP asíncronas para obtener o enviar recursos y datos a través de la red de una forma limpia, amigable y muy superior a su antiguo estándar hermano (`XMLHttpRequest`).
  
- **async / await:**
  Es un conjunto de palabras reservadas del lenguaje ('azúcar sintáctico') introducido en JavaScript moderno, que sirven para trabajar con acciones de tiempo indefinido como las promesas de red de una forma que se vea y lea igual de ordenado como si el código fuera totalmente síncrono.
  
- **JSON:**
  *JavaScript Object Notation* (Notación de Objeto de JavaScript). Es un formato de texto ligero, estructurado, plano y sumamente legible que sirve de estándar en toda la red de un lado a otro (frontend <-> backend) para organizar, serializar, transportar e intercambiar información estructurada de variables.
  
- **DOM:**
  *Document Object Model* (Modelo de Objetos del Documento). Es la forma en que el navegador web estructura un HTML en la memoria en una jerarquía u árbol de etiquetas. Nos permite leer, inyectar, escuchar y re-transformar desde el lenguaje JavaScript todo nuestro layout renderizado al vuelo asíncronamente.
  
- **Express:**
  Es un marco de trabajo (*Framework*) minimalista, muy robusto y con currículum comprobado de la industria construido sobre la tecnología y ambiente "Node.js". Facilita enormemente el diseño y levante de un servidor web local, al rutear *APIs*, servir archivos y usar capas extra (Middlewares) velozmente en comparación a crear servidores desde cero.

### Actividad 3

Identificación en el código de aplicación (en `app.js`):

- **¿Dónde se hace la petición al servidor?**
  En la constante que crea el `fetch`:
  ```javascript
  const respuesta = await fetch('/api/productos');
  // Otra (POST): const respuesta = await fetch('/api/productos', { method: 'POST', body:... })
  ```

- **¿Dónde se reciben los datos?**
  Cuando se parsea (traduce) la promesa ya devuelta y convertimos el texto y cabeceras en el objeto de JavaScript real:
  ```javascript
  const productos = await respuesta.json(); // o allProducts
  ```

- **¿Dónde se actualiza la interfaz?**
  En la función en la cual recorremos con `forEach()` todos los objetos del array renderizando cada propiedad y por cada elemento utilizando la propiedad del DOM local `appendChild` o insertando etiquetas mediante `innerHTML`, todo para pintarlo al usuario:
  ```javascript
  listaProductos.innerHTML = '';
  // ...
  tarjeta.innerHTML = `<h3>${producto.nombre}</h3>...`;
  // ...
  listaProductos.appendChild(tarjeta);
  ```
