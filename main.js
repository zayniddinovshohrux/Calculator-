let display = document.querySelector(".display");

let btn = Array.from(document.querySelectorAll(".button"));

btn.map((button) => {
    button.addEventListener("click" , (e) => {
       switch(e.target.innerText){
        case "AC":
            display.innerText ="0" ;
            brake;
            case "=":
               try{
                display.innerText = eval(display.innerText);
               }catch(e) {
                display.innerText = "Error!"
               }
                break;
            case "%":
                let passedText =display.innerText + "/100";
                display.innerText= eval(passedText);
                break;

            case "+/-":
                display.innerText = "-";
                break;
               
        default:
            if(display.innerText === "0" && e.target.innerText !== ".") {
                display.innerText = e.target.innerText
            } else(
                display.innerText += e.target.innerText
            )
           
       }
    })
})
