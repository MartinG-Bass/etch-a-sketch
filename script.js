//Initialize the 16x16 grid
createGrid(16);

//Hovering effect
const divs = document.querySelectorAll("#grid div div");
divs.forEach(item => item.addEventListener("mouseover", () =>  item.style.backgroundColor = "yellow"));
divs.forEach(item => item.addEventListener("mouseout", () =>  item.style.backgroundColor = "white"));

//Function for creating the grid
function createGrid(num){
    if(num > 100){
        alert(`${num} is too big of a number, the maximun is 100`);
        return "ERROR";
    } else if(num <= 0){
        alert(`The number must be more than 0`);
        return "ERROR";
    }

    //Remove the previus grid
    const grid = document.getElementById("grid");
    while(grid.firstChild){
        grid.removeChild(grid.firstChild);
    }


    for(let i=0; i < num; i++){
    const row = document.createElement("div");
    for(let j=0; j < num; j++){
        const element = document.createElement("div");
        row.appendChild(element);
    }
    grid.appendChild(row);
    }
}

//Event for the button to set a grid
const setGridBtn = document.getElementById("setGrid");
setGridBtn.addEventListener("click", ()=>{
    const gridSize = prompt("Select the grid size");
    createGrid(gridSize);
})