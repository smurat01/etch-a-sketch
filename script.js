const container = document.querySelector("#container");
let height = container.offsetHeight;
let width = container.offsetWidth;

function createDiv(number){
    container.innerHTML = "";

    for (let i = 0; i < number * number; i++) {
        let div = document.createElement("div");
        div.classList.add("grid");
        div.style.height = `${height/number}px`;
        div.style.width = `${width/number}px`;
        container.appendChild(div);
    }
    let divList = document.querySelectorAll(".grid");

    divList.forEach(item => {
        item.addEventListener("mouseenter", (e) => {
            e.target.style.backgroundColor = rgb();
        })
    })
}

createDiv(16);

const newGrid = document.createElement("button");
newGrid.textContent = "New Grid";
document.body.appendChild(newGrid);
newGrid.addEventListener("click", () => {
    let value = prompt("Enter a number", 2);
    if(value <= 100 && value >= 1) createDiv(value);
    else {alert("Enter a number between 1 to 100")};
});

function rgb(){
    return `rgb(${Math.floor(Math.random() * 256)}, 
                ${Math.floor(Math.random() * 256)}, 
                ${Math.floor(Math.random() * 256)})
            `;
}