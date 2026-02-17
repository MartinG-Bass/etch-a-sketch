//Initialize the 16x16 grid
const container = document.getElementById("container");
createGrid(16);

//Hovering effect
const divs = document.querySelectorAll("#container div div");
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
    
    for(let i=0; i < num; i++){
    const row = document.createElement("div");
    for(let j=0; j < num; j++){
        const element = document.createElement("div");
        row.appendChild(element);
    }
    container.appendChild(row);
}
}