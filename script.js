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

const checkLine = function(grid, line, value) {
    let i;
    for (i = 0; i < 9; i++) {
        if (grid[line][i] == value)
            return false;
    }

    return true;
}

const checkColumn = function(grid, col, value) {
    let i;
    for (i = 0; i < 9; i++) {
        if (grid[i][col] == value)
            return false;
    }

    return true;
}

const checkBox = function(grid, line, col, value) {
    let boxI = Math.floor(line / 3) * 3;
    let boxJ = Math.floor(col / 3) * 3;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (grid[boxI + i][boxJ + j] == value)
                return false;
        }
    }

    return true;
}

const condition = (grid, line, col, value) => {
    return checkLine(grid, line, value) &&
        checkColumn(grid, col, value) &&
        checkBox(grid, line, col, value);
}

const bkt = function() {
//bkt
}

const createGrid = function() {
//creategrid
}

createGrid();