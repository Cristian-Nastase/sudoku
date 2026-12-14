const gridElement = document.querySelector(".grid");
const gridElementSize = 81;

const loadGrid = function() {
    gridElement.replaceChildren();

    let index;

    for(index = 0; index < gridElementSize; index++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.innerText = Math.ceil(Math.random() * 9);

        gridElement.appendChild(cell);
    }
}

const numbers = 9;
const keypad = document.querySelector(".keypad");

const loadKeypad = function() {
    let index;
    for(index = 0; index < numbers; index++) {
        let number = document.createElement("button");
        number.classList.add("keypad__button");
        number.type = "button";
        number.innerText = index + 1;

        keypad.appendChild(number);
    }
}

loadGrid();
loadKeypad();

const grid = Array.from({length:9}, () => Array(9).fill(0));

const checkLine = function() {
//merge efectiv pe linie si da return la true daca poate fi pus elementul pe
//acea linie, fals in caz contrar
}

const checkColumn = function() {
//merge efectiv pe coloana si da return la true daca poate fi pus elementul pe
//coloana, fals contrar
}

const checkBox = function() {
//merge in casuta si da return la true daca nu intra in conflict cu
//orice alt element din casuta, fals contrar
}

const bkt = function() {
//incepe sa puna pentru fiecare element dupa conditiile checkLine/col/box 
}

const createGrid = function() {
    // apeleaza bkt si load grid
}

createGrid();