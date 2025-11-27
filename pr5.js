function login(){
    if (username === "Admin" && password === "1234"){
    alert ("you logged in succesfully");
}
else {
    alert ("invalid input");
}
}
let username = prompt("enter your username");
let password = prompt ("enter your password");
login()