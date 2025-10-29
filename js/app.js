const notas = document.getElementById("notas"); //Declarar la variable

const notasAguardar = "notasGuardadas" // ("notasGuardadas")Nombre con el que se guarda en el almacenamiento local

notas.value = localStorage.getItem(notasAguardar) || ""; //Si hay algo colocalo por el contrario si no hay nada agregar un texto vacio

notas.addEventListener("input", function () {
    localStorage.setItem(notasAguardar, notas.value) //Lo que contenga la variable notas.value  lo agregamos a notasAguardar 


})