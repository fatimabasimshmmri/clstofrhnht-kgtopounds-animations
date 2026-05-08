function calcCelsius(){
        let celsius = document.getElementById("celsius");
        let inputValue = celsius.value.trim();
        const errorMessage = document.getElementById("errorMessage1");
        if (inputValue === ""){
            celsius.classList.add("shake");
            errorMessage.style.visibility = "visible";
            setTimeout(function(){
                celsius.classList.remove("shake");
                errorMessage.style.visibility = "hidden";
            },1000);
        }else{
            var cFahen = ((celsius.value * 9)/5)+32;
            alert(cFahen);
        }
}

function calcFarhen(){
    let far = document.getElementById("farhen");
    let inputValue = far.value.trim();
    const errorMessage = document.getElementById("errorMessage2");
    if (inputValue === ""){
        far.classList.add("shake");
        errorMessage.style.visibility = "visible";
        setTimeout(function(){
            far.classList.remove("shake");
            errorMessage.style.visibility = "hidden";
        },1000);
    }else{
    var fCelsius = ((far.value -32)*5/9);
    alert(fCelsius);
    }
}

function calcKg(){
    let pounds = document.getElementById("pounds");
    let inputValue = pounds.value.trim();
    const errorMessage = document.getElementById("errorMessage3");
    if (inputValue === ""){
        pounds.classList.add("shake");
        errorMessage.style.visibility = "visible";
        setTimeout(function(){
            pounds.classList.remove("shake");
            errorMessage.style.visibility = "hidden";
        },1000);
    }else{
    var pKg = pounds.value/2.2;
    alert(pKg + "kg");
    }
}

function calcPounds() {
    let kgs = document.getElementById("kg");
    let inputValue = kgs.value.trim();
    const errorMessage = document.getElementById("errorMessage4");
    if (inputValue === "") {
        kgs.classList.add("shake");
        errorMessage.style.visibility = "visible";
        setTimeout(function () {
            kgs.classList.remove("shake");
            errorMessage.style.visibility = "hidden";
        }, 1000);
    } else {
        var kgPounds = kgs.value * 2.2;
        alert(kgPounds + "lbs");
    }
}