const propiedades = [

    {
        nombre: "Departamento moderno",
        distrito: "San Isidro",
        tipo: "departamento",
        precio: 1800,
        habitaciones: 2,
        banos: 2,
        imagen:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    },

    {
        nombre: "Casa familiar",
        distrito: "Miraflores",
        tipo: "casa",
        precio: 2800,
        habitaciones: 3,
        banos: 2,
        imagen:
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d"
    },

    {
        nombre: "Habitación amoblada",
        distrito: "Surco",
        tipo: "habitacion",
        precio: 900,
        habitaciones: 1,
        banos: 1,
        imagen:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
    }

];


let propiedadActual = null;


/* MOSTRAR PROPIEDADES */

function mostrarPropiedades(lista) {

    const contenedor =
        document.getElementById(
            "lista-propiedades"
        );

    contenedor.innerHTML = "";


    if (lista.length === 0) {

        contenedor.innerHTML = `
            <div>
                <h3>😕 No encontramos propiedades</h3>

                <p>
                    Prueba con otro distrito
                    o tipo de propiedad.
                </p>
            </div>
        `;

        return;
    }


    lista.forEach(propiedad => {

        const index =
            propiedades.indexOf(propiedad);


        contenedor.innerHTML += `

            <div class="property-card">

                <img
                    src="${propiedad.imagen}"
                    alt="${propiedad.nombre}"
                >

                <div class="property-info">

                    <h3>
                        ${propiedad.nombre}
                    </h3>

                    <p>
                        📍 ${propiedad.distrito}
                    </p>

                    <p>
                        🛏 ${propiedad.habitaciones}
                        habitaciones
                    </p>

                    <p>
                        🚿 ${propiedad.banos}
                        baños
                    </p>

                    <p class="price">
                        S/ ${propiedad.precio}
                        al mes
                    </p>

                    <button
                        onclick="verPropiedad(${index})"
                    >
                        Ver detalles
                    </button>

                </div>

            </div>

        `;

    });

}


/* BUSCAR */

function buscarPropiedades() {

    const busqueda =
        document
            .getElementById("busqueda")
            .value
            .toLowerCase()
            .trim();


    const tipo =
        document
            .getElementById("tipo")
            .value;


    const resultados =
        propiedades.filter(propiedad => {

            const coincideDistrito =
                propiedad.distrito
                    .toLowerCase()
                    .includes(busqueda);


            const coincideTipo =
                tipo === "todos" ||
                propiedad.tipo === tipo;


            return (
                coincideDistrito &&
                coincideTipo
            );

        });


    mostrarPropiedades(resultados);


    document
        .getElementById("propiedades")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* VER DETALLES */

function verPropiedad(index) {

    const propiedad =
        propiedades[index];


    if (!propiedad) {
        return;
    }


    propiedadActual = propiedad;


    document
        .getElementById("modal")
        .style.display = "flex";


    document
        .getElementById("modal-imagen")
        .src = propiedad.imagen;


    document
        .getElementById("modal-nombre")
        .textContent =
            propiedad.nombre;


    document
        .getElementById("modal-distrito")
        .textContent =
            "📍 " +
            propiedad.distrito;


    document
        .getElementById("modal-habitaciones")
        .textContent =
            "🛏 " +
            propiedad.habitaciones +
            " habitaciones";


    document
        .getElementById("modal-banos")
        .textContent =
            "🚿 " +
            propiedad.banos +
            " baños";


    document
        .getElementById("modal-precio")
        .textContent =
            "S/ " +
            propiedad.precio +
            " al mes";

}


/* CERRAR MODAL */

function cerrarModal() {

    document
        .getElementById("modal")
        .style.display = "none";


    propiedadActual = null;

}


/* CERRAR AL HACER CLIC AFUERA */

window.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById("modal");


        if (event.target === modal) {

            cerrarModal();

        }

    }
);


/* CERRAR CON ESC */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            cerrarModal();

        }

    }
);


/* CONTACTO */

function contactar() {

    alert(
        "📩 Gracias por tu interés en HogarPlus."
    );

}


/* INICIAR */

mostrarPropiedades(propiedades);