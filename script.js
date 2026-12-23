const grid = document.querySelector("#grid");

function drawGrid(size) {
    for (let i = 0; i < size; i++) {
        const row = document.createElement("div");
        row.id = "row";
        grid.appendChild(row);

        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div");
            cell.id = "cell";
            row.appendChild(cell);
        }
    }
}
drawGrid(16);

let cell = document.querySelectorAll("#cell");
let row = document.querySelectorAll("#row");

function deleteGrid() {
    cell = document.querySelectorAll("#cell");
    row = document.querySelectorAll("#row");

    for (let i = 0; i < row.length; i++) {
        grid.removeChild(row[i]);
    }
}

function randomColor() {
    let r = Math.random() * 255;
    let g = Math.random() * 255;
    let b = Math.random() * 255;

    return "rgb(" +  r + "," + g + "," + b + ")";
}

function createCellEvent() {
    cell = document.querySelectorAll("#cell");
    row = document.querySelectorAll("#row");

    for (let i = 0; i < cell.length; i++) {
        cell[i].addEventListener("mouseover", (event) => {
            cell[i].style.backgroundColor = randomColor();
        });
    }
}
createCellEvent();

function askNewSize() {
    let newSize = +(prompt("Enter the new size"));
    if (!(newSize > 0 || newSize <= 100)) {
        alert("Invalid");
    }
    return newSize;
}

const button = document.querySelector("button");
button.addEventListener("click", (event) => {
    deleteGrid();
    drawGrid(askNewSize());
    createCellEvent();
});