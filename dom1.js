//PROPERTIES
console.log(document.title);
console.log("my file is connected")
console.log(document.body);
console.log(document.forms);
console.log(document.links);


//MAJOR METHODS
let heading = document.getElementById("heading")
console.log(heading)
heading.textContent="WELCOME TO MAYONDO"
heading.style.color="blue"

let header = document.getElementById("first")
header.innerHTML = "<h2>For quality furniture products</h2>"


//EVENTS 


//MORE DOM METHODS.
let subHeadings=document.getElementsByTagName("h2")
console.log(subHeadings)

for (let i=0; i<subHeadings.length; i++){
console.log(subHeadings[i])
}

let paragraph = document.getElementsByClassName("about")
console.log(paragraph.length)


// let thirdTitle = document.querySelector("h3") //it selects the first available element
//  //this works exactly like css

// let thirdTitle = document.querySelector("#third_title"); // 

// let thirdTitle = document.querySelector(".thirdTitle"); //it selects the first available element with class name thirdTitle

let headingsArray = document.querySelectorAll("h2") //this captures everything
headingsArray[1].className = "container"
headingsArray[1].id = "sub_headings";

headingsArray[1].setAttribute("class", "container")
headingsArray[1].setAttribute("id", "sub_headings") 
headingsArray[1].textContent= "login"
headingsArray[1].style.backgroundColor = "green"




document.createElement()

