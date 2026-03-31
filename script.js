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
            e.target.style.backgroundColor = "black";
        })
    })
}

createDiv(16);