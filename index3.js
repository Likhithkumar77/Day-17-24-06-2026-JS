//Create examples demonstrating browser storage persistence.


function saveData() {
    let name = document.getElementById("username").value
    localStorage.setItem("userName", name)
    alert("Data saved")
}

function loadData(){
    let storedName = localStorage.getItem("userName")
        document.getElementById("output").textContent = "Stored Name: " + storedName

}
window.onload = loadData