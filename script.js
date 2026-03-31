const container = document.querySelector("#container");

function createDiv(number){
    for (let i = 0; i < number; i++) {
        let div = document.createElement("div");
        container.appendChild(div);
    }
}