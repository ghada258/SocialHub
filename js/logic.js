
const baseUrl = "https://tarmeezacademy.com/api/v1";
const user = JSON.parse(localStorage.getItem("user"));
const token = localStorage.getItem("token");
const currentUser = JSON.parse(localStorage.getItem("user"));




function showAlert(message , type){
    const alert = document.getElementById("Alert");
    const alertText = document.getElementById("alertText");

     console.log("Alert element:", alert);
    console.log("Alert Text element:", alertText);
    
     alertText.textContent = message;
    alert.classList.remove(
        "d-none",
        "alert-success",
        "alert-danger"
    );
    alert.classList.add(`alert-${type}`);
}





