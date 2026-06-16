function greetUser(){
    let message = "Hello World"; // global
    console.log(message);

    if (true) {
    let name = "Sandhiya"; //local scope
    }

    for(let i = 1; i <= 10; ++i){
        console.log(message + " " + i);
        
    }
}

greetUser();