function register(event) {
    event.preventDefault();

    let firstName = document.querySelector(".firstname").value;
    let password  = document.querySelector(".password").value;
    let confirmPassword = document.querySelector(".confirmPassword").value;
    let result = document.querySelector(".result");
    
    if (password[0] !== password[0].toUpperCase()) {
        result.innerHTML = "Start with capital letter!";
    }
    else if (!/[0-9]/.test(password)){
        result.innerHTML = "Use numbers in password";
    }
    else if (password !== confirmPassword){
        result.innerHTML = "Password do not match!";

    }
    else {
        result.innerHTML = "Welcome" + firstName;
    }
}