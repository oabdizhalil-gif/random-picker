function randomSelect(){
    const userInput = document.getElementById("names").value;
    const results = document.getElementById("results");
    //console.log(userInput);

    const nameArray = userInput
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .map(name => name.charAt(0).toUpperCase() + name.slice(1))
        .filter(Boolean);
    
    console.log(nameArray);

    const alertBox = document.getElementById("alert")

    function alertFn(message){
        alertBox.textContent = message;
        alertBox.classList.remove("hidden");

        setTimeout(() => {
            alertBox.classList.add("hidden");
        }, 2500);

    }
    if(nameArray.length < 2){
        alertFn("You need at least two participants");
        return;
    }


    
    const firstRandomIndex = Math.floor(Math.random() * nameArray.length);
    let secondRandomIndex = Math.floor(Math.random() * nameArray.length);

    while(firstRandomIndex === secondRandomIndex){
        secondRandomIndex = Math.floor(Math.random() * nameArray.length);
    }
  
    
    const result = `${nameArray[firstRandomIndex]} → ${nameArray[secondRandomIndex]}`;

    console.log(result);
    results.textContent = result;


}