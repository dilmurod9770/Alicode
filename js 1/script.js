var ism = prompt("Ismingizni kiriting").trim();
console.log("Assalomu alekum" + " " + `${ism}`);
if(ism ==""){
    alert("ismingizni kiriting!")
    var ism = prompt("Ismingizni kiriting").trim();
    console.log("ismingizni kiritmagansiz");
    
}else if (ism.length <= 3) {
    alert("ism juda qisqa")

    var ism = prompt("Ismingizni kiriting").trim();
}

var unverset = prompt("nimaga unversetetga kirmoqchisiz").trim();

console.log(unverset.replaceAll("unverset", "Alicode")); 