function cambiar_colores(){
contador = 1;
contador2 = 1;
numero = 0;
while (contador <= 100){
numero = Math.floor(Math.random() * (100 - -100 + 1) + -100);
parametro = contador.toString();
if (numero < -80){
document.getElementById(parametro).style.backgroundColor = "black";
}
if (numero >= -80 && numero < -60){
document.getElementById(parametro).style.backgroundColor = "blue";
}
if (numero >= -60 && numero < -40){
document.getElementById(parametro).style.backgroundColor = "green";
}   
if (numero >= -40 && numero < -20){
document.getElementById(parametro).style.backgroundColor = "yellow";
}  
if (numero >= -20 && numero < 0){
document.getElementById(parametro).style.backgroundColor = "orange";
}
if (numero >= 0 && numero < 20){
document.getElementById(parametro).style.backgroundColor = "red";
}
if (numero >= 20 && numero < 40){
document.getElementById(parametro).style.backgroundColor = "purple";
}
if (numero >= 40 && numero < 60){
document.getElementById(parametro).style.backgroundColor = "pink";
}
if (numero >= 60 && numero < 80){
document.getElementById(parametro).style.backgroundColor = "brown";
}
if (numero >= 80 && numero <= 100){
document.getElementById(parametro).style.backgroundColor = "#008080";
}
contador++;
}
while (contador2 <= 100){
numero = Math.floor(Math.random() * (100 - -100 + 1) + -100);
dibujarLineaSegunFlujo(numero, contador2);
contador2++;
}
}

function dibujarLineaSegunFlujo(numero, contador2){
if (numero < -80){
document.getElementById(contador2).innerHTML = "&#8595;";
} else if (numero >= -80 && numero < -60){
document.getElementById(contador2).innerHTML = "&#8594;";
} else if (numero >= -60 && numero < -40){
document.getElementById(contador2).innerHTML = "&#8593;";
} else if (numero >= -40 && numero < -20){
document.getElementById(contador2).innerHTML = "&#8592;";
} else if (numero >= -20 && numero < 0){
document.getElementById(contador2).innerHTML = "&#8595;";
} else if (numero >= 0 && numero < 20){
document.getElementById(contador2).innerHTML = "&#8594;";
} else if (numero >= 20 && numero < 40){
document.getElementById(contador2).innerHTML = "&#8593;";
} else if (numero >= 40 && numero < 60){
document.getElementById(contador2).innerHTML = "&#8592;";
} else if (numero >= 60 && numero < 80){
document.getElementById(contador2).innerHTML = "&#8595;";
} else if (numero >= 80 && numero <= 100){
document.getElementById(contador2).innerHTML = "&#8594;";
}
}
