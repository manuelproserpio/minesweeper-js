let filas = Number(prompt("Filas: ", 10));
let columnas = Number(prompt("Columnas: ", 10));
let cantidadMinas = Number(prompt("¿Cuántas minas querés?: ", 15));

const contenedor = document.getElementById("tablero");
contenedor.style.gridTemplateColumns = `repeat(${columnas}, 40px)`;

let matriz = [];
let primerClic = true;

const coloresNumeros = {
    1: "blue",
    2: "green",
    3: "orange",
    4: "darkblue",
    5: "maroon",
    6: "turquoise",
    7: "black",
    8: "gray"
};

for (let i = 0; i < filas; i++) {
    matriz[i] = [];
    for (let j = 0; j < columnas; j++) {
        matriz[i][j] = 0;
    }
}

function generarMinas(filaPrimerClic, columnaPrimerClic) {
    let minasColocadas = 0;
    while (minasColocadas < cantidadMinas) {
        let f = Math.floor(Math.random() * filas);
        let c = Math.floor(Math.random() * columnas);

        if (matriz[f][c] !== "M" && !(f === filaPrimerClic && c === columnaPrimerClic)) {
            matriz[f][c] = "M";
            minasColocadas++;
        }
    }

    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (matriz[i][j] !== "M") {
                matriz[i][j] = contarMinasAlrededor(i, j);
            }
        }
    }
}

function contarMinasAlrededor(f, c) {
    let contador = 0;
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            let nuevaF = f + i;
            let nuevaC = c + j;
            if (nuevaF >= 0 && nuevaF < filas && nuevaC >= 0 && nuevaC < columnas) {
                if (matriz[nuevaF][nuevaC] === "M") {
                    contador++;
                }
            }
        }
    }
    return contador;
}

function revelarCelda(f, c) {
    const celdaHTML = document.querySelector(`[data-fila="${f}"][data-columna="${c}"]`);
    
    if (!celdaHTML || celdaHTML.classList.contains("revelada") || celdaHTML.textContent === "🚩") return;

    celdaHTML.classList.add("revelada");
    celdaHTML.style.backgroundColor = "#ffffff";

    let valor = matriz[f][c];

    if (valor === "M") {
        celdaHTML.textContent = "💣";
        celdaHTML.style.backgroundColor = "#ffcccc";
        alert("¡BOOM! Perdiste.");
        return;
    }

    if (valor > 0) {
        celdaHTML.textContent = valor;
        celdaHTML.style.color = coloresNumeros[valor];
    } else {
        celdaHTML.textContent = ""; 
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                let nuevaF = f + i;
                let nuevaC = c + j;
                if (nuevaF >= 0 && nuevaF < filas && nuevaC >= 0 && nuevaC < columnas) {
                    revelarCelda(nuevaF, nuevaC);
                }
            }
        }
    }
}

for (let i = 0; i < filas; i++) {
    for (let j = 0; j < columnas; j++) {
        const celda = document.createElement("div");
        celda.classList.add("celda");
        celda.dataset.fila = i;
        celda.dataset.columna = j;

        celda.addEventListener("click", () => {
            if (celda.textContent === "🚩" || celda.classList.contains("revelada")) return;

            let f = Number(celda.dataset.fila);
            let c = Number(celda.dataset.columna);

            if (primerClic) {
                generarMinas(f, c);
                primerClic = false;
            }

            revelarCelda(f, c);
        });

        celda.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            
            if (celda.classList.contains("revelada")) return;

            if (celda.textContent === "🚩") {
                celda.textContent = "";
            } else {
                celda.textContent = "🚩";
            }
        });

        contenedor.appendChild(celda);
    }
}