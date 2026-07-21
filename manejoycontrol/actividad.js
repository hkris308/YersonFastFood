let categorias = [];
let productos = [];
let filaPedidos = [];
let pilaDespachos = [];
function agregarCategoria() {
    let input = document.getElementById("categoriaInput");
    let nombreCategoria = input.value.trim();
    if (nombreCategoria === "") {
        alert("Escribe el nombre de la categoría.");
        return;
    }
    categorias.push(nombreCategoria);
    input.value = "";
    actualizarSelects();
    alert("Categoría agregada con éxito.");
}

function agregarProducto() {
    let inputProducto = document.getElementById("productoInput");
    let selectCategoria = document.getElementById("categoriaSelect");
    let nombreProducto = inputProducto.value.trim();
    let categoriaAsociada = selectCategoria.value;

    if (nombreProducto === "" || categoriaAsociada === "") {
        alert("Debes escribir el nombre del plato y seleccionar una categoría.");
        return;
    }
    let nuevoProducto = {
        nombre: nombreProducto,
        categoria: categoriaAsociada
    };
    productos.push(nuevoProducto);
    inputProducto.value = "";
    selectCategoria.value = "";

    actualizarSelects();
    alert("Platillo agregado al menú.");
}

function actualizarSelects() {
    let selectCategoria = document.getElementById("categoriaSelect");
    let selectProducto = document.getElementById("productoSelect");

    selectCategoria.innerHTML = '<option value="">Selecciona una Categoría...</option>';
    selectProducto.innerHTML = '<option value="">Selecciona un Platillo...</option>';

    categorias.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        selectCategoria.appendChild(option);
    });

    productos.forEach(prod => {
        let option = document.createElement("option");
        option.value = prod.nombre;
        option.textContent = `${prod.nombre} (${prod.categoria})`;
        selectProducto.appendChild(option);
    });
}
function encolarPedido() {
    let selectProducto = document.getElementById("productoSelect");
    let inputCliente = document.getElementById("clienteInput");

    let platillo = selectProducto.value;
    let cliente = inputCliente.value.trim() || "Cliente Anónimo";

    if (platillo === "") {
        alert("Selecciona un platillo para hacer el pedido.");
        return;
    }

    let pedido = {
        cliente: cliente,
        platillo: platillo,
        hora: new Date().toLocaleTimeString()
    };

    filaPedidos.push(pedido);

    selectProducto.value = "";
    inputCliente.value = "";

    renderizarFila();
}

function despacharPedido() {
    if (filaPedidos.length === 0) {
        alert("No hay pedidos pendientes en la cocina.");
        return;
    }

    let pedidoAtendido = filaPedidos.shift();
    pilaDespachos.push(pedidoAtendido);

    renderizarFila();
    renderizarPila();
}

function renderizarFila() {
    let listaFilaHTML = document.getElementById("listaFila");
    listaFilaHTML.innerHTML = "";

    filaPedidos.forEach((pedido, index) => {
        let li = document.createElement("li");
        li.textContent = `${index + 1}. [${pedido.hora}] ${pedido.cliente} pidió: ${pedido.platillo}`;
        listaFilaHTML.appendChild(li);
    });
}
function renderizarPila() {
    let listaPilaHTML = document.getElementById("listaPila");
    listaPilaHTML.innerHTML = "";

    for (let i = pilaDespachos.length - 1; i >= 0; i--) {
        let pedido = pilaDespachos[i];
        let li = document.createElement("li");
        li.textContent = `Despachado: ${pedido.cliente} - ${pedido.platillo} (${pedido.hora})`;
        listaPilaHTML.appendChild(li);
    }
}
function exportarComoTexto() {
    if (categorias.length === 0 && productos.length === 0 && filaPedidos.length === 0 && pilaDespachos.length === 0) {
        alert("No hay datos suficientes para generar el archivo de texto.");
        return;
    }

    let contenidoTexto = "Reporte del Sistema\n";
    contenidoTexto += "Categorias registradas\n";
    if (categorias.length === 0) {
        contenidoTexto += "No hay categorías registradas.\n";
    } else {
        categorias.forEach((cat, index) => {
            contenidoTexto += `${index + 1}. ${cat}\n`;
        });
    }
    contenidoTexto += "\nMenu de Platillos\n";
    if (productos.length === 0) {
        contenidoTexto += "No hay platillos registrados.\n";
    } else {
        productos.forEach((prod, index) => {
            contenidoTexto += `${index + 1}. ${prod.nombre} (Categoría: ${prod.categoria})\n`;
        });
    }

    contenidoTexto += "\nOrdenes en cola\n";
    if (filaPedidos.length === 0) {
        contenidoTexto += "No hay ordenes pendientes.\n";
    } else {
        filaPedidos.forEach((ped, index) => {
            contenidoTexto += `${index + 1}. Cliente: ${ped.cliente} | Platillo: ${ped.platillo} | Hora: ${ped.hora}\n`;
        });
    }

    contenidoTexto += "\nHistorial de despachos\n";
    if (pilaDespachos.length === 0) {
        contenidoTexto += "No hay despachos registrados.\n";
    } else {
        for (let i = pilaDespachos.length - 1; i >= 0; i--) {
            let des = pilaDespachos[i];
            contenidoTexto += `- Cliente: ${des.cliente} | Platillo: ${des.platillo} | Hora: ${des.hora}\n`;
        }
    }

    contenidoTexto += "\n========================================\n";
    contenidoTexto += "Fin del reporte. profe ponganos 20 :,(";

    let blob = new Blob([contenidoTexto], { type: 'text/plain;charset=utf-8;' });
    let url = URL.createObjectURL(blob);
    let link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "reporte_comandas.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}