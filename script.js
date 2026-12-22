const grid = document.querySelector("#grid");

let rows = 16;
let columns = 16;

for (let i = 0; i < rows; i++) {
    const row = document.createElement("div");
    row.id = "row";
    grid.appendChild(row);

    for (let j = 0; j < columns; j++) {
        const cell = document.createElement("div");
        cell.id = "cell";
        row.appendChild(cell);
    }
}

const cell = document.querySelectorAll("#cell");

function createCellEvent() {
    for (let i = 0; i < cell.length; i++) {
        cell[i].addEventListener("mouseover", (event) => {
            cell[i].style.backgroundColor = "#f0f0f0";
        });
        cell[i].addEventListener("mouseout", (event) => {
            cell[i].style.backgroundColor = "#26262b";
        });
    }
}

createCellEvent();