"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");



nightColorBtn.addEventListener("click", () => {
    document.body.style.background = "#121212";
})

lightColorBtn.addEventListener("click", () => {
   document.body.style.background = "#FFFFFF"; 
})


