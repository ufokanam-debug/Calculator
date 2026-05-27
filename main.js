function addition() {
    var result=Number(document.getElementById("first_no").value)+Number(document.getElementById("second_no").value)
    document.getElementById("answer").innerHTML=result;
}

function subtraction() {
    var result=Number(document.getElementById("first_no").value)-Number(document.getElementById("second_no").value)
    document.getElementById("answer").innerHTML=result;
}

function multiplication() {
    var result=Number(document.getElementById("first_no").value)*Number(document.getElementById("second_no").value)
    document.getElementById("answer").innerHTML=result;
}

function division() {
    var result=Number(document.getElementById("first_no").value)/Number(document.getElementById("second_no").value)
    document.getElementById("answer").innerHTML=result;
}