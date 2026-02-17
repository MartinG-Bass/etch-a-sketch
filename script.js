//Initialize the 16x16 grid
const container = document.getElementById("container");

for(let i=0; i < 16; i++){
    const row = document.createElement("div");
    for(let j=0; j < 16; j++){
        const element = document.createElement("div");
        row.appendChild(element);
    }
    container.appendChild(row);
}

//Hovering effect
const divs = document.querySelectorAll("#container div div");
divs.forEach(item => item.addEventListener("mouseover", () =>  item.style.backgroundColor = "yellow"));
divs.forEach(item => item.addEventListener("mouseout", () =>  item.style.backgroundColor = "white"));

//Function for creating the grid