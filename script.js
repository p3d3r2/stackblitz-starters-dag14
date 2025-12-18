console.log("Hello World");

// 1. Henter hamburgerikonet fra html
const hamburgerToggle = document.querySelector("#hamburgerToggle");
console.log(hamburgerToggle);

// 2. Legger til en hendelse aktivert med et museklikk
hamburgerToggle.addEventListener("click", function () {
    console.log("Is the button clicked?");

    // 3. Når vi har aktivert med et museklikk henter vi ul-elementet fra html
    const navList = document.querySelector("#navList");
    console.log(navList);

    // navList.style.display = "flex"

    // 4. bytter vi aktivt klassenavn
    navList.classList.toggle("hamburgerList");
});

//
//

const dropDownOne = document.querySelector("#dropDownOne");
console.log(dropDownOne);

dropDownOne.addEventListener("click", function () {
    console.log("clicked?");

    const showTextOne = document.querySelector("#showTextOne");

    showTextOne.classList.toggle("visible");
});