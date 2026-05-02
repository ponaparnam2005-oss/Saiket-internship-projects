document.getElementById("myForm").addEventListener("submit", function(e){

  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(name === "" || email === "" || password === ""){
    alert("Please fill all fields");
  }
  else{
    alert("Registration Successful");
  }

});