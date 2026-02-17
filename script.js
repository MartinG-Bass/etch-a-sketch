const PIXELS_OF_GRID = 960;
const INITIAL_SIZE_OF_GRID = 16;
const PIXELS_OF_BORDER = 1;

//Initialize the 16x16 grid
createGrid(INITIAL_SIZE_OF_GRID);

//Hovering effect
function giveHoveringEffect(flag){
    const divs = document.querySelectorAll("#grid div div");
    
    //Flag 1 => Standard (yellow/white)
    if(flag === 1){
        divs.forEach(item => item.addEventListener("mouseover", () =>  item.style.backgroundColor = "yellow"));
    }
    
    //Flag 2 => random rgb + opacity
    if (flag === 2){
        divs.forEach(item => item.style.backgroundColor= "rgb(0 0 0 / 0)");
        
        divs.forEach(item => item.addEventListener("mouseover", () => {
            let oldRGB = item.style.backgroundColor;
            oldRGB = oldRGB.split(" ");
            
            const oldOpacity = Number(oldRGB[3].slice(0,oldRGB[3].length-1));
            let newOpacity = oldOpacity;
            if(newOpacity < 0.9){
                newOpacity += 0.1;
            }
            
            const red = Math.floor(255*Math.random());
            const blue = Math.floor(255*Math.random());
            const green = Math.floor(255*Math.random());

            item.style.backgroundColor = `rgb(${red} ${green} ${blue} / ${newOpacity})`;
        }));
    }

    divs.forEach(item => item.addEventListener("mouseout", () =>{
        let oldRGB = item.style.backgroundColor;
        oldRGB = oldRGB.split(" ");

        item.style.backgroundColor = `rgb(0, 0, 0, ${oldRGB[3]}`;
    }));
}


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

    //Create the new grid
    const paddingGrid = (PIXELS_OF_GRID-PIXELS_OF_BORDER*(num+1))/(2*num);

    for(let i=0; i < num; i++){
    const row = document.createElement("div");
        for(let j=0; j < num; j++){
            const element = document.createElement("div");
            element.style.padding = `${paddingGrid}px`;
            row.appendChild(element);
        }
    grid.appendChild(row);
    }

    giveHoveringEffect(2);
}

//Event for the button to set a grid
const setGridBtn = document.getElementById("setGrid");
setGridBtn.addEventListener("click", ()=>{
    const gridSize = Number(prompt("Select the grid size"));
    createGrid(gridSize);
})