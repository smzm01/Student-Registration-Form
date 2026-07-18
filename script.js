document.getElementById("registrationForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("fullName").value.trim();

let email=document.getElementById("email").value.trim();

let age=document.getElementById("age").value.trim();

let faculty=document.getElementById("faculty").value;

let gender=document.querySelector("input[name='gender']:checked");

if(name=="" || email=="" || age=="" || faculty=="" || gender==null){

window.location.href="invalid.html";

return;

}

localStorage.setItem("studentName",name);

window.location.href="success.html";

});