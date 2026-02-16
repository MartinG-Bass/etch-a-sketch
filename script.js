const container = document.getElementById("container");
container.
for(let i=0; i < 16; i++){
    const row = document.createElement("div");
    for(let j=0; j < 16; j++){
        const element = document.createElement("div");
        element.textContent = i;
        row.appendChild(element);
    }
    container.appendChild(row);
}