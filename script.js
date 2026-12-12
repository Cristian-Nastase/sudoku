const grid = document.querySelector(".grid");
const gridSize = 81;

const loadGrid = function() {
    grid.replaceChildren();

    let index;

    for(index = 0; index < gridSize; index++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.innerText = Math.ceil(Math.random() * 9);

        grid.appendChild(cell);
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