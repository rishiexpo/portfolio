import { calculate } from "./logic.mjs";
let expression="", evaluated=false;
const value=document.querySelector("#value"), line=document.querySelector("#expression"), message=document.querySelector("#message");
function render(){value.textContent=expression||"0";}
function handle(key){
  if(key==="AC"){expression="";line.textContent="Ready";evaluated=false;message.textContent="";render();return;}
  if(key==="Backspace"){expression=expression.slice(0,-1);evaluated=false;message.textContent="";render();return;}
  if(key==="="){
    try{const previous=expression; const answer=calculate(expression);expression=String(answer);line.textContent=previous+" =";message.textContent="";evaluated=true;render();}
    catch(error){message.textContent=error.message;}
    return;
  }
  if(!/^[0-9.+\-*/()×÷]$/.test(key))return;
  if(evaluated&&!/[+\-*/×÷]/.test(key))expression="";
  evaluated=false;message.textContent="";
  if(expression.length<120){expression+=key;render();}
}
document.querySelector(".keypad").addEventListener("click", e=>{const button=e.target.closest("button"); if(button)handle(button.dataset.key);});
document.addEventListener("keydown", e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const key=e.key==="Enter"?"=":e.key==="Escape"?"AC":e.key;if(/^[0-9.+\-*/()=]$/.test(key)||["Backspace","AC"].includes(key)){e.preventDefault();handle(key);}});
