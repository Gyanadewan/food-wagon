const handelNavLoginBtn = () => {
    window.location.href = "login.html";
}

const handleGobackBtn = () => {
     window.location.href = "index.html"
}

const loginBtn = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  if(email=== "gyanadewan11@gmail.com" && password ==="12345"){
    // console.log(typeof password)
    alert("successfully!")
    window.location.href="succesfullyPage.html"
  }
  else{
    console.log("Wrong ")
  }
}