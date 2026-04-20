


const Calculate = () => {
  let income = +document.getElementById("income").value;
  let ads = +document.getElementById("ads").value;
  let salery = +document.getElementById("salery").value;
  let eletctraciy = +document.getElementById("eletctraciy").value;
  let water = +document.getElementById("water").value;

  let Sum = income - (ads + salery + eletctraciy + water);
     document.getElementById("Plu").innerText = (`${Sum}$`)

  if (Sum > 0) {
    document.getElementById("Plus").innerText = Sum + " $";
     
    
  } else {
    document.getElementById("Negative").innerText = Sum + " $";
  }
}
;



const Clear = () => {
  document.getElementById("income").value = "";
  document.getElementById("ads").value = "";
  document.getElementById("salery").value = "";
  document.getElementById("eletctraciy").value = "";
  document.getElementById("water").value = "";

  document.getElementById("Plu").innerText = "0 $";
  document.getElementById("Plus").innerText = "0$";
  document.getElementById("Negative").innerText = "0$";
};