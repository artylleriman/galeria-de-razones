// Base de datos de razones (¡personaliza estas!)
const razones = [
    {
        id: 1,
        texto: "Por tu risa contagiosa que ilumina mis días más grises",
        categoria: "💖 Como me haces sentir",
        favorita: false
    },
    {
        id: 2,
        texto: "Por cómo me miras como si fuera lo mejor que te ha pasado",
        categoria: "👀 Tus miradas",
        favorita: false
    },
    {
        id: 3,
        texto: "Por tu paciencia infinita cuando soy terco como una mula",
        categoria: "🌟 Tu personalidad",
        favorita: false
    },
    {
        id: 4,
        texto: "por todas las veces en las q pones tus caristas graciosas y lindas",
        categoria: "😊 Tus gestos únicos",
        favorita: false
    },
    {
        id: 5,
        texto: "Por cómo haces que lo ordinario se sienta extraordinario",
        categoria: "💫 Tu magia",
        favorita: false
    },
    {
        id: 6,
        texto: "Por la carita dulce que pones",
        categoria: "🍰 Momentos adorables",
        favorita: false
    },
    {
        id: 7,
        texto: "por tu grandioso corazón bondadoso",
        categoria: "💕tu corazón",
        favorita: false
    },
    {
        id: 8,
        texto: "tu hermoso rostro que me tiene hipnotizado",
        categoria: "😻 tu belleza",
        favorita: false
    },
    
    
];

let razonActual = 0;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('total-razones').textContent = razones.length;
    actualizarContador();
});

// Funciones principales
function empezarGaleria() {
    document.getElementById('portada').style.display = 'none';
    document.getElementById('galeria').style.display = 'block';
    mostrarRazon(razonActual);
    lanzarConfeti();
}

function mostrarRazon(index) {
    const razon = razones[index];
    document.getElementById('texto-razon').textContent = razon.texto;
    document.getElementById('categoria').textContent = razon.categoria;
    document.getElementById('numero').textContent = razon.id;
    
    // Actualizar corazón si es favorita
    const corazonBtn = document.querySelector('.btn-favorito i');
    corazonBtn.className = razon.favorita ? 'fas fa-heart' : 'far fa-heart';
    
    actualizarContador();
}

function siguienteRazon() {
    razonActual = (razonActual + 1) % razones.length;
    mostrarRazon(razonActual);
}

function razonAnterior() {
    razonActual = (razonActual - 1 + razones.length) % razones.length;
    mostrarRazon(razonActual);
}

function razonAleatoria() {
    let nuevaRazon;
    do {
        nuevaRazon = Math.floor(Math.random() * razones.length);
    } while (nuevaRazon === razonActual && razones.length > 1);
    
    razonActual = nuevaRazon;
    mostrarRazon(razonActual);
    lanzarConfeti();
}

function marcarFavorito() {
    razones[razonActual].favorita = !razones[razonActual].favorita;
    const corazonBtn = document.querySelector('.btn-favorito i');
    corazonBtn.className = razones[razonActual].favorita ? 'fas fa-heart' : 'far fa-heart';
    
    // Efecto visual
    if (razones[razonActual].favorita) {
        corazonBtn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            corazonBtn.style.transform = 'scale(1)';
        }, 300);
    }
}

function verFavoritas() {
    document.getElementById('galeria').style.display = 'none';
    document.getElementById('favoritas').style.display = 'block';
    
    const lista = document.getElementById('lista-favoritas');
    lista.innerHTML = '';
    
    const favoritas = razones.filter(r => r.favorita);
    
    if (favoritas.length === 0) {
        lista.innerHTML = '<p class="no-favoritas">Aún no has marcado razones como favoritas 💔</p>';
        return;
    }
    
    favoritas.forEach(razon => {
        const elemento = document.createElement('div');
        elemento.className = 'item-favorita';
        elemento.innerHTML = `
            <div class="favorita-numero">Razón #${razon.id}</div>
            <div class="favorita-texto">${razon.texto}</div>
            <div class="favorita-categoria">${razon.categoria}</div>
        `;
        lista.appendChild(elemento);
    });
}

function volverGaleria() {
    document.getElementById('favoritas').style.display = 'none';
    document.getElementById('galeria').style.display = 'block';
}

function volverPortada() {
    document.getElementById('galeria').style.display = 'none';
    document.getElementById('portada').style.display = 'block';
}

function actualizarContador() {
    document.getElementById('razon-actual').textContent = razonActual + 1;
}



// Efecto de confeti (simple)
function lanzarConfeti() {
    const confeti = document.getElementById('confeti');
    confeti.innerHTML = '';
    
    for (let i = 0; i < 20; i++) {
        const corazon = document.createElement('div');
        corazon.innerHTML = '❤️';
        corazon.style.position = 'fixed';
        corazon.style.fontSize = Math.random() * 20 + 10 + 'px';
        corazon.style.left = Math.random() * 100 + 'vw';
        corazon.style.top = '-50px';
        corazon.style.zIndex = '9999';
        corazon.style.animation = `caer ${Math.random() * 2 + 1}s linear forwards`;
        confeti.appendChild(corazon);
        
        setTimeout(() => {
            corazon.remove();
        }, 2000);
    }
}




// Añadir estilos de animación para confeti
const style = document.createElement('style');
style.textContent = `
@keyframes caer {
    to {
        transform: translateY(100vh) rotate(${Math.random() * 360}deg);
        opacity: 0;
    }
}
.no-favoritas {
    text-align: center;
    padding: 40px;
    font-size: 1.2rem;
    color: #6c757d;
}
.item-favorita {
    background: #fff5f7;
    padding: 20px;
    margin: 15px 0;
    border-radius: 15px;
    border-left: 5px solid #ff6b8b;
}
.favorita-numero {
    color: #ff6b8b;
    font-weight: bold;
    margin-bottom: 5px;
}
.favorita-texto {
    font-size: 1.1rem;
    margin: 10px 0;
}
.favorita-categoria {
    font-size: 0.9rem;
    color: #888;
}
`;
document.head.appendChild(style);

// Añade más razones personalizadas aquí:
// Solo copia y pega más objetos en el array 'razones'