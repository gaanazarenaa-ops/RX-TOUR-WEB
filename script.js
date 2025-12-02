/* ==================== SCRIPT PRINCIPAL ====================
   Maneja la interactividad de la web.
   - Header glassmorphism al hacer scroll
   - Menú hamburguesa
   - Animaciones de scroll
   - Carrusel de edificios
   - Smooth scroll
================================================================= */

// ==================== CONFIGURACIÓN DEL HEADER GLASSMORPHISM ====================
// Al hacer scroll, el header obtiene un fondo translúcido y borrosidad.

const header = document.getElementById("header")
let lastScrollTop = 0

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  // Activar glassmorphism después de 100px de scroll
  if (scrollTop > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScrollTop = scrollTop
})

// ==================== MENÚ HAMBURGUESA ====================
// Toggle entre mostrar/ocultar el menú en móvil.

const menuToggle = document.getElementById("menu-toggle")
const mobileMenu = document.getElementById("mobile-menu")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  mobileMenu.classList.toggle("active")
})

// Cerrar menú al hacer clic en un link
const navLinks = document.querySelectorAll(".mobile-menu .nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    mobileMenu.classList.remove("active")
  })
})

// ==================== SMOOTH SCROLL ====================
// Los links de navegación hacen scroll suave a las secciones.

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})

// ==================== ANIMACIONES CON INTERSECTION OBSERVER ====================
// Los elementos que tienen la clase "fade-in" se animan cuando entran en la pantalla.

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = entries.indexOf(entry) * 0.1 + "s"
      entry.target.classList.add("fade-in")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observar todos los elementos con clase "fade-in"
document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el)
})

// ==================== DOS IMAGENES Y SLIDER ====================
function moveSlider() {
  // Obtenemos el valor del input (0 a 100)
  const sliderValue = document.getElementById("slider").value;
  
  // Seleccionamos la imagen superior y el botón visual
  const overlay = document.getElementById("imgOverlay");
  const button = document.getElementById("sliderButton");

  // Ajustamos el ancho de la imagen superpuesta
  overlay.style.width = sliderValue + "%";
  
  // Movemos el botón visual para que siga la línea
  button.style.left = sliderValue + "%";
}

// ==================== EDIFICIOS - SELECCIÓN Y PANEL DE DETALLES ====================
// Al hacer clic en un edificio, muestra información y carrusel.

const timelineItems = document.querySelectorAll(".timeline-item");
const buildingDetails = document.getElementById("building-details");

// --- REFERENCIAS AL SLIDER DE ARRIBA (TIMELINE) ---
const timelineImgAfter = document.getElementById("timeline-img-after");
const timelineImgBefore = document.getElementById("timeline-img-before");
const timelineInput = document.getElementById("timeline-slider");

// --- DATOS DE LOS EDIFICIOS ---
const buildingsData = {
  palacio: {
    title: "Palacio Salvo",
    year: "Año: 1928",
    description: "Pasado: En el lugar donde hoy se encuentra el Palacio Salvo estaba la Confitería La Giralda, un café muy popular en Montevideo y célebre por ser el sitio donde se interpretó por primera vez La Cumparsita en 1917. El edificio fue demolido en la década de 1920 para dar lugar a la construcción del Palacio Salvo. Presente El Palacio Salvo, diseñado por Mario Palanti e inaugurado el 12 de octubre de 1928, tiene unos 95 m de altura (105 m con la aguja) y 27 pisos. De estilo ecléctico, combina Art Déco, neogótico y neoclásico. Aunque fue pensado como hotel de lujo, hoy alberga apartamentos, oficinas y locales comerciales, además del Museo del Tango. Declarado Monumento Histórico Nacional en 1996, es considerado el “hermano gemelo” del Palacio Barolo en Buenos Aires.",
    imgAfter: "/assets/ciudadela/4.jpeg",
    imgBefore: "/assets/ciudadela/4.png"
  },
  hotel: {
    title: "Hotel Radisson",
    year: "Año: 1952",
    description: "Pasado: El terreno, parte del padrón 4909 frente a Plaza Independencia, estaba ocupado antes de los años 1940 por edificios administrativos y comerciales de baja altura, entre ellos dependencias del Banco de la República y de la Caja Nacional de Ahorros. Tras la demolición de la Ciudadela y las transformaciones urbanas de fines del siglo XIX y comienzos del XX, el área fue modernizándose, sin un edificio emblemático único. Ese conjunto heterogéneo fue finalmente reemplazado cuando se proyectó el Hotel Victoria Plaza en la década de 1940. Presente El Hotel Victoria Plaza, hoy un hotel cinco estrellas, fue inaugurado el 15 de diciembre de 1952 con un diseño modernista del estudio argentino SEPRA. Cuenta con alrededor de 232 habitaciones, casino, centro de convenciones, el restaurante Arcadia en el piso 25 y la Sala Blanes con mural de Roberto Cadenas en el piso 6. Entre 2015 y 2016 recibió una importante renovación de unos 10 millones de dólares. Muy utilizado para congresos internacionales, ha alojado a numerosas personalidades como Richard Nixon, Neil Armstrong, Ava Gardner y los reyes de España.",
    imgAfter: "/assets/ciudadela/6.png",
    imgBefore: "/assets/ciudadela/6.jpg"
  },
  torre: {
    title: "Torre Ejecutiva",
    year: "Año: 2009",
    description: "Pasado: El predio estaba destinado originalmente a un Palacio de Justicia que nunca llegó a completarse, por lo que permaneció en gran parte vacío durante décadas. Bajo el futuro emplazamiento de la torre se halló un antiguo reservorio de agua del siglo XVIII, parte del sistema colonial de abastecimiento. Presente La torre es hoy la sede del Poder Ejecutivo de Uruguay. Con unos 56 metros y 12 pisos, su construcción comenzó en 1963 como proyecto judicial, pero quedó paralizada hasta retomarse y finalizarse en 2008–2009, momento en que se definió su uso presidencial. De arquitectura moderna y fachada vidriada, destina los últimos pisos al Presidente y su equipo, y forma parte de un complejo ampliado con una segunda torre para oficinas públicas.",
    imgAfter: "/assets/ciudadela/3.jpeg",
    imgBefore: "/assets/ciudadela/3.png"
  },
  teatro: {
    title: "Teatro Solís",
    year: "Año: 1856",
    description: "Pasado: Antes de construirse el Teatro Solís, el terreno era un descampado con barrancos, dunas y senderos, sin urbanización significativa. El predio fue comprado por 31 000 pesos a Ramón de las Carreras para levantar el teatro. Presente El Teatro Solís fue construido entre 1842 y 1856, con interrupciones durante la Guerra Grande, e inaugurado el 25 de agosto de 1856 con Ernani de Verdi. Su diseño original de Carlo Zucchi fue adaptado por Francisco Javier de Garmendia, y entre 1869 y 1874 se incorporaron cuerpos laterales proyectados por Víctor Rabú. De estilo neoclásico republicano, tiene un peristilo con columnas corintias y capacidad para unas 1 500 personas. Llamado así en honor a Juan Díaz de Solís, pasó a ser teatro público tras su compra por la Intendencia en 1937. Cerró en 1998 para una gran reforma y reabrió en 2004. Hoy alberga a la Comedia Nacional, la Orquesta Filarmónica y la Banda Sinfónica, mantiene la tradición de la farola roja encendida en días de función y es reconocido por su excelente acústica vinculada a una antigua fuente subterránea.",
    imgAfter: "/assets/ciudadela/2.jpeg",
    imgBefore: "/assets/ciudadela/2.png"
  },
  estatua: {
    title: "Monumento de Artigas",
    year: "Año: 1923",
    description: "Pasado: En este lugar se encontraba parte de la antigua Ciudadela de Montevideo, cuyas murallas y bastiones fueron demolidos en 1837. Luego funcionó allí el Mercado Viejo, retirado hacia la década de 1870. A comienzos del siglo XX, el área pasó a ser una plaza ajardinada diseñada por Carlos Thays en 1905. Entre 1896 y 1906 también estuvo en uno de sus costados un monumento a Joaquín Suárez, luego trasladado. En síntesis, antes del monumento a Artigas el sitio evolucionó de fortificación a mercado y finalmente a plaza pública dentro del proceso de modernización urbana. Presente El monumento a Artigas fue inaugurado el 28 de febrero de 1923. La obra, del escultor italiano Angelo Zanelli, consiste en una estatua ecuestre de bronce sobre un pedestal de granito gris pulido.",
    imgAfter: "/assets/ciudadela/5.jpeg",
    imgBefore: "/assets/ciudadela/5.png"
  },
  puerta: {
    title: "Puerta de la Ciudadela",
    year: "Año: 1745",
    description: "Pasado: La Puerta de la Ciudadela fue la entrada principal de la ciudad fortificada de Montevideo, parte de un sistema defensivo con murallas, baluartes y un foso. Contaba con un puente levadizo y era un punto estratégico por donde ingresaban personas y mercancías. La Ciudadela perdió su función militar en el siglo XIX y las murallas fueron demolidas entre 1829 y 1837. La puerta se desmontó y almacenó en 1879, y más tarde, en 1959, se reconstruyó como monumento histórico cerca de su ubicación original. Presente: Hoy la Puerta de la Ciudadela es uno de los pocos vestigios visibles de la antigua ciudad amurallada. Está en Plaza Independencia, junto a la peatonal Sarandí, marcando simbólicamente el acceso a la Ciudad Vieja. Fue restaurada en 2009 para consolidar su estructura y protegerla. Actualmente funciona como símbolo histórico y punto turístico, conservando elementos como las ranuras del puente levadizo que evocan su función defensiva original.",
    imgAfter: "/assets/ciudadela/1.png",
    imgBefore: "/assets/ciudadela/1.jpeg"
  },
};

// --- LÓGICA DE CLICKS EN LA LÍNEA DE TIEMPO ---
timelineItems.forEach((item) => {
  item.addEventListener("click", function () {
    const buildingKey = this.dataset.building;
    const data = buildingsData[buildingKey];

    if (data) {
      // 1. Actualizar textos
      document.getElementById("building-title").textContent = data.title;
      document.getElementById("building-year").textContent = data.year;
      document.getElementById("building-description").textContent = data.description;

      // 2. Actualizar las imágenes del slider TIMELINE
      timelineImgAfter.src = data.imgAfter;
      timelineImgBefore.src = data.imgBefore;

      // 3. Resetear el slider TIMELINE al 50%
      timelineInput.value = 50;
      moveSliderTimeline(); // Aplicar el reset visualmente

      // 4. Mostrar panel y hacer scroll
      buildingDetails.classList.remove("hidden");
      buildingDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  });
});

// --- FUNCIÓN 1: MUEVE SOLO EL SLIDER DE ARRIBA (TIMELINE) ---
function moveSliderTimeline() {
    const sliderVal = document.getElementById("timeline-slider").value;
    const overlay = document.getElementById("timeline-overlay");
    const button = document.getElementById("timeline-button");

    overlay.style.width = sliderVal + "%";
    button.style.left = sliderVal + "%";
}

// --- FUNCIÓN 2: MUEVE SOLO EL SLIDER DE ABAJO (ESTÁTICO) ---
function moveSliderStatic() {
    const sliderVal = document.getElementById("static-slider").value;
    const overlay = document.getElementById("static-overlay");
    const button = document.getElementById("static-button");

    overlay.style.width = sliderVal + "%";
    button.style.left = sliderVal + "%";
}

// ==================== TOUR VIRTUAL ====================
// El botón "Ver Tour Completo" abre el tour en nueva pestaña.
// TODO: Reemplaza la URL con tu tour real.

const fullTourButton = document.getElementById("full-tour-button")
fullTourButton.addEventListener("click", (e) => {
  e.preventDefault()
  // REEMPLAZA ESTA URL CON TU TOUR REAL
  const tourURL = "https://gaanazarenaa-ops.github.io/RX-CIUDADELA/"
  window.open(tourURL, "_blank")
})

// ==================== CARGAR IMÁGENES ====================
// Esta función es opcional si prefieres cargar imágenes locales.
// Actualmente usa placeholders, pero puedes modificarla.

function setupImagePaths() {
  /* 
    Si deseas usar imágenes locales:
    1. Crea una carpeta "images" en la raíz del proyecto
    2. Coloca tus imágenes allí
    3. Actualiza los paths aquí:
    
    Ejemplo:
    const images = [
        'images/palacio.jpg',
        'images/hotel.jpg',
        'images/torre.jpg'
    ];
    */
}

// ==================== UTILIDADES ====================
// Función para agregar clases dinámicamente (si es necesario)

function addClass(element, className) {
  if (element.classList) {
    element.classList.add(className)
  } else {
    element.className += " " + className
  }
}

function removeClass(element, className) {
  if (element.classList) {
    element.classList.remove(className)
  } else {
    element.className = element.className.replace(
      new RegExp("(^|\\b)" + className.split(" ").join("|") + "(\\b|$)", "gi"),
      " ",
    )
  }
}

// ==================== LOG DE INICIALIZACIÓN ====================
console.log("[Plaza Independencia] Web cargada correctamente ✓")
console.log("[Plaza Independencia] Glassmorphism header: activado")
console.log("[Plaza Independencia] Menú responsivo: activado")
console.log("[Plaza Independencia] Scroll suave: activado")
