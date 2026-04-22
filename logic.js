let country = "China"

if (country === "El Salvador") {
 document.getElementById("El Salvador").textContent = "The typical food from El Salvador are: Pupusas"
}else if(country === "Guatemala") {
    document.getElementById("Guatemala").textContent = "The typical food from Guatemala is: El Pepián"
}else if(country === "Nicaragua") {
    document.getElementById("Nicaragua").textContent = "The typica food from Nicaragua is: El Gallo Pinto"
}else if(country === "Honduras") {
    document.getElementById("Honduras").textContent = "The typical food from Honduras is: Sopa de Caracol"
}else if(country === "Costa Rica"){
    document.getElementById("Costa Rica").textContent = "The typical food from Costa Rica is: Rondón"
} else {
    let message = document.getElementById("search-results")
    message.textContent = "The country is not in the list!!"
    message.style.color = "red"
}