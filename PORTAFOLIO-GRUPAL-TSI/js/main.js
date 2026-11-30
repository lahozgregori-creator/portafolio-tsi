
"use strict";

// =====================================
// MENÚ DE NAVEGACIÓN
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// =====================================
// AÑO DEL PIE DE PÁGINA
// =====================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =====================================
// INFORMACIÓN DE LOS INTEGRANTES
// =====================================

const integrantes = [

    // =================================
    // INTEGRANTE 1: ERICK
    // =================================

    {
        id: 1,
        nombre: "Erick David Solano Rijo",
        edad: 20,
        matricula: "25-EISN-2-059",

        carrera:
            "Ingeniería en Sistemas y Computación - Universidad Dominicana O&M",

        ocupacion: "Trabajador en el área de cambio de divisas",

        foto: "img/perfiles/integrante1.jpeg",
        inicial: "E",

        presentacion:
            "Soy Erick David Solano Rijo, tengo 20 años y soy graduado del Politécnico Calasanz en el área de Administración y Desarrollo de Aplicaciones Informáticas. Actualmente trabajo en el área de cambio de divisas. Elegí estudiar Ingeniería en Sistemas y Computación porque me interesa el mundo de la informática y quiero ampliar mis conocimientos en programación, redes y bases de datos. Considero que esta carrera ofrece oportunidades para desarrollar soluciones tecnológicas y adquirir habilidades que me permitan crecer tanto personal como profesionalmente. Durante mi trayectoria académica he realizado diferentes trabajos relacionados con la tecnología, la programación y las redes, fortaleciendo mis conocimientos y mi interés por esta área.",

        proyectos: [
            {
                titulo: "Diseño e implementación de topologías de red",
                descripcion:
                    "Proyecto académico relacionado con el diseño y la configuración de redes informáticas mediante Cisco Packet Tracer, utilizando dispositivos de red y conexiones para representar una infraestructura de comunicación.",
                imagen: "img/proyectos/erick-proyecto-1.jpeg"
            },
            {
                titulo: "Diseño y gestión de bases de datos",
                descripcion:
                    "Trabajo práctico enfocado en la creación y organización de bases de datos, incluyendo el diseño de tablas, almacenamiento de información y establecimiento de relaciones entre los datos mediante Microsoft Access.",
                imagen: "img/proyectos/erick-proyecto-2.jpeg"
            },
            {
                titulo: "Sistema de amortización de préstamos",
                descripcion:
                    "Proyecto orientado a los cálculos financieros, la organización de cuotas y la planificación de pagos de préstamos mediante herramientas de hojas de cálculo como Microsoft Excel.",
                imagen: "img/proyectos/erick-proyecto-3.jpeg"
            }
        ],

        habilidades:
            "Conocimientos básicos de programación, creación y administración de bases de datos, redes informáticas, manejo de herramientas tecnológicas y resolución de problemas. Interés en continuar desarrollando habilidades en el área de la informática y el desarrollo de aplicaciones.",

        blog:
            "https://sites.google.com/view/inteligenciaartificialelpresen/inicio?authuser=0"
    },


    // =================================
    // INTEGRANTE 2: CAMILLE
    // =================================

    {
        id: 2,
        nombre: "Camille Elizabeth Araujo García",
        edad: "",
        matricula: "24-SISN-2-035",

        carrera:
            "Ingeniería en Sistemas y Computación - Universidad Dominicana O&M",

        ocupacion: "",

        foto: "img/perfiles/integrante2.jpeg",
        inicial: "C",

        presentacion:
            "Me considero una persona curiosa, creativa y comprometida con mi crecimiento académico y profesional. Elegí Ingeniería en Sistemas y Computación porque me interesa la tecnología, especialmente la ciberseguridad, la protección de información y el desarrollo de soluciones informáticas. Me motiva comprender cómo funcionan los sistemas digitales y aprender a prevenir amenazas que puedan afectar la seguridad de las personas y las organizaciones. Me gusta explorar nuevas herramientas tecnológicas, aprender constantemente y descubrir cómo la informática puede contribuir a resolver problemas y promover un uso seguro y responsable de Internet.",

        proyectos: [
            {
                titulo: "Zetta Labs - Blog de ciberseguridad",
                descripcion:
                    "Proyecto enfocado en la creación de un espacio informativo sobre ciberseguridad, herramientas de seguridad digital y temas relacionados con la protección de la información y el uso seguro de Internet.",
                imagen: "img/proyecto2/camille-proyecto-1.png"
            },
            {
                titulo: "Sistema de inventario para una tienda",
                descripcion:
                    "Proyecto académico realizado durante el semestre anterior, enfocado en la gestión y organización del inventario de una tienda.",
                imagen: "img/proyecto2/camille-proyecto-2.png"
            }
        ],

        habilidades:
            "Conocimientos básicos de programación en JavaScript, manejo de herramientas de Microsoft Office y Google Workspace, creación y organización de páginas web mediante plataformas como Google Sites, conocimientos fundamentales de ciberseguridad, protección de información y buenas prácticas para el uso seguro de Internet. También cuento con habilidades para la investigación, el análisis y la búsqueda de soluciones mediante herramientas tecnológicas.",

        blog:
            "https://sites.google.com/view/zetta-labs?usp=sharing"
    },


    // =================================
    // INTEGRANTE 3: GREGORI
    // =================================

    {
        id: 3,
        nombre: "Gregori Micaias La Hoz Lebron",
        edad: "",
        matricula: "25-EISN-2-019",

        carrera:
            "Ingeniería en Sistemas y Computación - Universidad Dominicana O&M",

        ocupacion: "",

        foto: "img/perfiles/integrante3.jpeg",
        inicial: "G",

        presentacion:
            "Me considero una persona creativa, con interés en la tecnología y comprometida con mi crecimiento académico y profesional. Elegí Ingeniería en Sistemas y Computación porque me permite combinar mi creatividad con mi interés por la tecnología, especialmente en áreas como la ciberseguridad y el desarrollo web. Me llama la atención conocer cómo funcionan las herramientas tecnológicas, aprender a proteger la información y crear soluciones digitales que puedan ser útiles para las personas y los negocios. A lo largo de mi formación académica he tenido la oportunidad de trabajar en diferentes proyectos relacionados con el desarrollo web, entre ellos páginas para agencias de viajes, operadores turísticos y restaurantes. Estas experiencias me han permitido fortalecer mis conocimientos en la creación de páginas web y comprender cómo la tecnología puede ayudar a promocionar servicios y mejorar la presencia digital de los negocios.",

        proyectos: [
            {
                titulo: "Gic Trips - Agencia de viajes",
                descripcion:
                    "Proyecto de desarrollo web para Gic Trips, una agencia de viajes. La página está orientada a presentar sus servicios y ofrecer una presencia digital para dar a conocer sus propuestas turísticas.",
                imagen: "img/proyecto3/gregoriproyecto1.png"
            },
            {
                titulo: "Enigma Restaurant",
                descripcion:
                    "Proyecto de creación de una página web para Enigma Restaurant, enfocada en presentar el restaurante y ofrecer a los visitantes una forma digital de conocer su propuesta gastronómica.",
                imagen: "img/proyecto3/gregoriproyecto2.png"
            },
            {
                titulo: "BLD Tours - Tour operador",
                descripcion:
                    "Proyecto de desarrollo web para BLD Tours, un operador turístico. El sitio está destinado a presentar sus servicios y facilitar la promoción de sus experiencias y ofertas turísticas.",
                imagen: "img/proyecto3/gregoriproyecto3.png"
            }
        ],

        habilidades:
            "Cuento con habilidades creativas y conocimientos relacionados con el desarrollo de páginas web, diseño y organización de contenido digital. He trabajado en proyectos de sitios web para agencias de viajes, operadores turísticos y restaurantes. También tengo interés en el área de la ciberseguridad, la protección de información y las buenas prácticas para mantener un entorno digital seguro. Me caracterizo por mi creatividad, iniciativa, capacidad de aprendizaje y disposición para explorar nuevas herramientas tecnológicas.",

        blog:
            "https://sites.google.com/view/ciberescudord/inicio"
    },


    // =================================
    // INTEGRANTE 4: ANTHONY
    // =================================

    {
        id: 4,
        nombre: "Anthony Jose Parra Marte",
        edad: "",
        matricula: "24-MISN-2-013",

        carrera:
            "Ingeniería en Sistemas y Computación - Universidad Dominicana O&M",

        ocupacion: "",

        foto: "img/perfiles/integrante4.jpeg",
        inicial: "A",

        presentacion:
            "¡Hola! Mi nombre es Anthony Jose Parra Marte, soy estudiante de Ingeniería en Sistemas y Computación en la Universidad Dominicana O&M. Elegí esta carrera porque me interesa bastante el papel que desempeña la tecnología en la vida cotidiana y cómo puede facilitar diferentes actividades. Me gustaría aprender a manejar con mayor dominio los programas y herramientas de programación para convertirme en programador y seguir adquiriendo conocimientos en el área tecnológica. Actualmente manejo ciertos programas relacionados con la tecnología y la programación, y tengo el deseo de continuar aprendiendo y desarrollando nuevas habilidades. Aunque mi área laboral es diferente a lo que estudio, siempre trato de poner empeño en cada materia y aprovechar al máximo los conocimientos que puedo adquirir. Mi objetivo es seguir creciendo académica y profesionalmente hasta llegar a ser un profesional en el área que me gusta.",

        proyectos: [
            {
                titulo: "Evolución de los teléfonos celulares",
                descripcion:
                    "Proyecto académico sobre la evolución de los teléfonos celulares, mostrando los cambios y avances que han experimentado estos dispositivos a lo largo del tiempo y su impacto en la comunicación y la vida cotidiana.",
                imagen: "img/proyecto4/parrafoto1.png"
            },
            {
                titulo: "Organigramas generales y departamentales",
                descripcion:
                    "Proyecto académico enfocado en la representación de estructuras organizacionales mediante organigramas generales y departamentales, mostrando la distribución de áreas, funciones y relaciones dentro de una organización.",
                imagen: "img/proyecto4/parrafoto2.png"
            }
        ],

        habilidades:
            "Conocimientos y manejo de algunos programas relacionados con la tecnología y la programación. Interés en ampliar sus habilidades informáticas, aprender nuevas herramientas tecnológicas y desarrollar un mayor dominio de los programas de programación. Se caracteriza por su disposición para aprender, su esfuerzo académico y su interés en continuar creciendo profesionalmente.",

        // ÚNICO CAMBIO: ENLACE CORRECTO DEL BLOG DE ANTHONY
        blog:
            "https://sites.google.com/view/evoluciondelostelefonosparra/p%C3%A1gina-principal"
    }

];


// =====================================
// ELEMENTOS DE LA PÁGINA
// =====================================

const teamGrid = document.getElementById("team-grid");
const profileSection = document.getElementById("perfil");
const profileContent = document.getElementById("profile-content");
const backButton = document.getElementById("back-to-team");


// =====================================
// MOSTRAR INTEGRANTES
// =====================================

function mostrarIntegrantes() {

    if (!teamGrid) return;

    teamGrid.innerHTML = "";

    integrantes.forEach(integrante => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("team-card");
        tarjeta.setAttribute("tabindex", "0");
        tarjeta.setAttribute("role", "button");

        tarjeta.setAttribute(
            "aria-label",
            "Ver portafolio de " + integrante.nombre
        );

        const fotoTarjeta = integrante.foto
            ? `
                <img
                    src="${integrante.foto}"
                    alt="Fotografía de ${integrante.nombre}"
                    style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;"
                    onerror="this.style.display='none';this.parentElement.textContent='${integrante.inicial}'"
                >
              `
            : integrante.inicial;

        tarjeta.innerHTML = `
            <div class="member-avatar">
                ${fotoTarjeta}
            </div>

            <h3>${integrante.nombre}</h3>

            <p>${integrante.carrera}</p>

            <span class="member-link">
                Ver portafolio →
            </span>
        `;

        tarjeta.addEventListener("click", () => {
            mostrarPerfil(integrante.id);
        });

        tarjeta.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                mostrarPerfil(integrante.id);
            }

        });

        teamGrid.appendChild(tarjeta);

    });

}


// =====================================
// MOSTRAR PORTAFOLIO INDIVIDUAL
// =====================================

function mostrarPerfil(id) {

    const estudiante = integrantes.find(
        integrante => integrante.id === id
    );

    if (!estudiante || !profileSection || !profileContent) return;


    // PROYECTOS

    const proyectosHTML = estudiante.proyectos.map(proyecto => {

        const imagenProyecto = proyecto.imagen
            ? `
                <div class="project-image" style="width:100%;margin-bottom:18px;">
                    <img
                        src="${proyecto.imagen}"
                        alt="${proyecto.titulo}"
                        loading="lazy"
                        style="display:block;width:100%;max-height:280px;object-fit:contain;border-radius:12px;"
                        onerror="this.parentElement.style.display='none';"
                    >
                </div>
              `
            : "";

        return `
            <article class="project-item">

                ${imagenProyecto}

                <h4>${proyecto.titulo}</h4>

                <p>${proyecto.descripcion}</p>

            </article>
        `;

    }).join("");


    // FOTOGRAFÍA

    const fotografia = estudiante.foto

        ? `
            <img
                src="${estudiante.foto}"
                alt="Fotografía de ${estudiante.nombre}"
                style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"
                onerror="this.style.display='none';this.parentElement.textContent='${estudiante.inicial}'"
            >
          `

        : estudiante.inicial;


    // BLOG PERSONAL

    const blogHTML = estudiante.blog

        ? `
            <a
                href="${estudiante.blog}"
                target="_blank"
                rel="noopener noreferrer"
                class="blog-link"
            >
                Visitar mi blog personal ↗
            </a>
          `

        : "";


    // EDAD

    const edadHTML = estudiante.edad
        ? `<p>Edad: ${estudiante.edad} años</p>`
        : "";


    // OCUPACIÓN

    const ocupacionHTML = estudiante.ocupacion
        ? `
            <div class="profile-block">
                <h3>Ocupación actual</h3>
                <p>${estudiante.ocupacion}</p>
            </div>
          `
        : "";


    // CONTENIDO DEL PERFIL

    profileContent.innerHTML = `

        <div class="profile-header">

            <div class="profile-photo">
                ${fotografia}
            </div>

            <div class="profile-info">

                <span class="eyebrow">
                    PORTAFOLIO PERSONAL
                </span>

                <h2>${estudiante.nombre}</h2>

                <p>${estudiante.carrera}</p>

                ${edadHTML}

                <p>Matrícula: ${estudiante.matricula}</p>

            </div>

        </div>


        <div class="profile-block">

            <h3>Sobre mí</h3>

            <p>${estudiante.presentacion}</p>

        </div>


        ${ocupacionHTML}


        <div class="profile-block">

            <h3>Mis proyectos</h3>

            <div class="project-list">
                ${proyectosHTML}
            </div>

        </div>


        <div class="profile-block">

            <h3>Habilidades y experiencia</h3>

            <p>${estudiante.habilidades}</p>

        </div>


        ${estudiante.blog ? `
            <div class="profile-block">

                <h3>Mi blog personal</h3>

                <p>
                    Conoce más sobre mi trabajo visitando mi blog.
                </p>

                ${blogHTML}

            </div>
        ` : ""}

    `;


    // OCULTAR TARJETAS Y MOSTRAR PERFIL

    if (teamGrid && teamGrid.parentElement) {
        teamGrid.parentElement.hidden = true;
    }

    profileSection.hidden = false;

    profileSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =====================================
// REGRESAR A LOS INTEGRANTES
// =====================================

if (backButton) {

    backButton.addEventListener("click", () => {

        profileSection.hidden = true;

        if (teamGrid && teamGrid.parentElement) {
            teamGrid.parentElement.hidden = false;
        }

        const integrantesSection = document.getElementById("integrantes");

        if (integrantesSection) {
            integrantesSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

}


// =====================================
// INICIAR PORTAFOLIOS
// =====================================

mostrarIntegrantes();
