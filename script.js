const inPut = document.getElementById("input");
const buttons = document.querySelectorAll("button");
let string = '';
let arr = Array.from(buttons);
arr.forEach(btn =>{
    btn.addEventListener("click",(e)=>{     
            if(e.target.innerHTML == "="){
            string = eval(string);
            inPut.value=string;
        }
        else if(e.target.innerHTML == "Del"){
            string = string.substring(0,string.length-1);
            inPut.value=string;
        }
        else if(e.target.innerHTML == "AC"){
            string = "";
            inPut.value=string;
        }
        else{
            string += e.target.innerHTML;
            inPut.value=string;
        }       
            
    });
});
