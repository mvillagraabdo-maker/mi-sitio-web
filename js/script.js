let contador = 0;

const numero = document.getElementById("numero");
const mensaje = document.getElementById("mensaje");

const btnSumar = document.getElementById("sumar");
const btnRestar = document.getElementById("restar");
const btnReset = document.getElementById("reset");

function actualizarContador(){

  numero.textContent = contador;

  if(contador > 0){

    numero.style.color = "lime";
    mensaje.textContent = "Número positivo";

  }else if(contador < 0){

    numero.style.color = "red";
    mensaje.textContent = "Número negativo";

  }else{

    numero.style.color = "white";
    mensaje.textContent = "Contador en cero";

  }

}

btnSumar.addEventListener("click", function(){

  contador++;

  actualizarContador();

});

btnRestar.addEventListener("click", function(){

  contador--;

  actualizarContador();

});

btnReset.addEventListener("click", function(){

  contador = 0;

  actualizarContador();

});

actualizarContador();