const cards = document.getElementById("cards");
const search = document.getElementById("search");
const searchId = document.getElementById("searchId");
const aldeaSel = document.getElementById("aldea");
const rangoSel = document.getElementById("rango");

let personajes = [];
let filtrado = [];


async function cargar() {
    try {
        const res = await fetch("https://naruto-br-api.site/characters");
        personajes = await res.json();

        if (!Array.isArray(personajes) && personajes.characters) {
            personajes = personajes.characters;
        }

        llenarFiltros(personajes);
        aplicarFiltros();

    } catch (err) {
        cards.innerHTML = `<p style="color:white; padding:20px">Error al cargar API</p>`;
    }
}


function llenarFiltros(data) {
    const aldeas = [...new Set(data.map(p => p.village).filter(Boolean))];
    const rangos = [...new Set(data.map(p => p.rank).filter(Boolean))];

    aldeas.forEach(a => {
        const op = document.createElement("option");
        op.value = a;
        op.textContent = a;
        aldeaSel.appendChild(op);
    });

    rangos.forEach(r => {
        const op = document.createElement("option");
        op.value = r;
        op.textContent = r;
        rangoSel.appendChild(op);
    });
}


function aplicarFiltros() {
    filtrado = personajes;

    const nombre = search.value.toLowerCase();
    const id = parseInt(searchId.value);
    const aldea = aldeaSel.value;
    const rango = rangoSel.value;

    if (nombre) {
        filtrado = filtrado.filter(p =>
            (p.name || "").toLowerCase().includes(nombre)
        );
    }

    if (!isNaN(id)) {
        filtrado = filtrado.filter(p => p.id === id);
    }

    if (aldea) {
        filtrado = filtrado.filter(p => p.village === aldea);
    }

    if (rango) {
        filtrado = filtrado.filter(p => p.rank === rango);
    }

    mostrar(filtrado);
}


function mostrar(lista) {
    cards.classList.add("fade");

    setTimeout(() => {
        cards.classList.remove("fade");
    }, 200);

    cards.innerHTML = "";

    lista.forEach(p => {
        const img = p.profile_image || p.images?.[0] || "https://via.placeholder.com/300";
        const nombre = p.name || "Desconocido";
        const aldea = p.village || "No especificado";
        const rango = p.rank || "No especificado";

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <img src="${img}">
                    <h3>${nombre}</h3>
                </div>

                <div class="card-back">
                    <p><b>ID:</b> ${p.id}</p>
                    <p><b>Aldea:</b> ${aldea}</p>
                    <p><b>Rango:</b> ${rango}</p>
                    <p><b>Poder:</b> ${p.power || "?"}</p>
                </div>
            </div>
        `;

        cards.appendChild(div);
    });
}


search.addEventListener("input", aplicarFiltros);
searchId.addEventListener("input", aplicarFiltros);
aldeaSel.addEventListener("change", aplicarFiltros);
rangoSel.addEventListener("change", aplicarFiltros);
document.getElementById("resetBtn").addEventListener("click", () => {
    
    search.value = "";
    searchId.value = "";
    aldeaSel.value = "";
    rangoSel.value = "";
    mostrar(personajes);
});


cargar();






