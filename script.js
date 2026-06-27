const letras = [
    { letra: "A", palabra: "Aguacate", tipo: "vocal" },
    { letra: "B", palabra: "Barco", tipo: "consonante" },
    { letra: "C", palabra: "Casa", tipo: "consonante" },
    { letra: "D", palabra: "Dado", tipo: "consonante" },
    { letra: "E", palabra: "Elefante", tipo: "vocal" },
    { letra: "F", palabra: "Flor", tipo: "consonante" },
    { letra: "G", palabra: "Gato", tipo: "consonante" },
    { letra: "H", palabra: "Helado", tipo: "consonante" },
    { letra: "I", palabra: "Iglesia", tipo: "vocal" },
    { letra: "J", palabra: "Jirafa", tipo: "consonante" },
    { letra: "K", palabra: "Koala", tipo: "consonante" },
    { letra: "L", palabra: "Luna", tipo: "consonante" },
    { letra: "M", palabra: "Manzana", tipo: "consonante" },
    { letra: "N", palabra: "Nube", tipo: "consonante" },
    { letra: "O", palabra: "Oso", tipo: "vocal" },
    { letra: "P", palabra: "Perro", tipo: "consonante" },
    { letra: "Q", palabra: "Queso", tipo: "consonante" },
    { letra: "R", palabra: "Ratón", tipo: "consonante" },
    { letra: "S", palabra: "Sol", tipo: "consonante" },
    { letra: "T", palabra: "Tigre", tipo: "consonante" },
    { letra: "U", palabra: "Uva", tipo: "vocal" },
    { letra: "V", palabra: "Vaca", tipo: "consonante" },
    { letra: "W", palabra: "Waffle", tipo: "consonante" },
    { letra: "X", palabra: "Xilófono", tipo: "consonante" },
    { letra: "Y", palabra: "Yate", tipo: "consonante" },
    { letra: "Z", palabra: "Zapato", tipo: "consonante" }
];

let contador = 0;
const contenedor = document.getElementById("contenedor");

function cargarLetras(lista) {
    contenedor.innerHTML = "";

    lista.forEach(item => {
        contenedor.innerHTML += `
        <div class="card ${item.tipo}" onclick="voltear(this)">
            <div class="card-inner">
                <div class="card-frente">
                    <h1>${item.letra}</h1>
                </div>
                <div class="card-dorso">
                    <h3>${item.palabra}</h3>
                </div>
            </div>
        </div>
        `;
    });
}

function voltear(card) {
    if (!card.classList.contains("vista")) {
        contador++;
        document.getElementById("contador").textContent = contador;
        card.classList.add("vista");
    }
    card.classList.toggle("volteada");
}

function filtrar(tipo) {
    if (tipo === "todas") {
        cargarLetras(letras);
    } else {
        const vocales = letras.filter(letra => letra.tipo === "vocal");
        cargarLetras(vocales);
    }
}

cargarLetras(letras);