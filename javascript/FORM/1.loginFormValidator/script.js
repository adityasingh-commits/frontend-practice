let em = document.querySelector("#email")
let pw = document.querySelector("#password")
let fm = document.querySelector("form")

fm.addEventListener("submit", function(dets){
    dets.preventDefault();

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailans = emailRegex.test(em.value)
    let passwordans = passwordRegex.test(pw.value)

    let isValid = true;

    if(!emailans){
        document.querySelector("#emailError").textContent = "Email is invalid!!";
        document.querySelector("#emailError").style.display = "initial";
        isValid = false;
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Password is invalid!!";
        document.querySelector("#passwordError").style.display = "Initial";
        isValid = false;
    }

    if(isValid){
        document.querySelector("#resultMessage").textContent = "Login Successfull"
    }
   
})