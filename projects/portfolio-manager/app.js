// All records stay in this browser; no account or backend is required.
const key="rishiexpo-projects-v1", statuses=["Planned","In progress","Completed"], form=document.querySelector("#project-form"), list=document.querySelector("#list"), feedback=document.querySelector("#feedback");
let entries=[];try{const saved=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(saved))entries=saved.filter(p=>p&&typeof p.name==="string"&&statuses.includes(p.status));}catch{}
let editing=null;
function save(){try{localStorage.setItem(key,JSON.stringify(entries));return true;}catch{feedback.textContent="Storage unavailable. Changes will not survive refresh.";return false;}}
function safeUrl(raw){if(!raw)return "";try{const u=new URL(raw);return ["https:","http:"].includes(u.protocol)?u.href:"";}catch{return "";}}
function text(tag,value){const el=document.createElement(tag);el.textContent=value;return el;}
function reset(){form.reset();editing=null;document.querySelector("#save").textContent="Add project";document.querySelector("#cancel").hidden=true;}
function render(){
  document.querySelector("#total").textContent=entries.length;
  document.querySelector("#active").textContent=entries.filter(p=>p.status==="In progress").length;
  document.querySelector("#done").textContent=entries.filter(p=>p.status==="Completed").length;
  const query=document.querySelector("#search").value.trim().toLowerCase(), filter=document.querySelector("#filter").value;
  const filtered=entries.filter(p=>(p.name+" "+p.stack).toLowerCase().includes(query)&&(filter==="All"||p.status===filter));list.replaceChildren();
  if(!filtered.length){list.append(text("p",entries.length?"No matching projects.":"No projects yet. Add your first project."));return;}
  for(const p of filtered){
    const item=document.createElement("article");item.className="item";
    const detail=document.createElement("div"), tag=text("span",p.status);tag.className="tag";detail.append(tag,text("h3",p.name),text("p",p.stack||"No technology specified"));
    const url=safeUrl(p.url);if(url){const link=text("a","Open repository / demo ↗");link.href=url;link.target="_blank";link.rel="noopener noreferrer";detail.append(link);}
    const actions=document.createElement("div");actions.className="actions";
    const edit=text("button","Edit");edit.addEventListener("click",()=>{editing=p.id;form.elements.name.value=p.name;form.elements.stack.value=p.stack;form.elements.status.value=p.status;form.elements.url.value=p.url;document.querySelector("#save").textContent="Save changes";document.querySelector("#cancel").hidden=false;form.elements.name.focus();});
    const remove=text("button","Delete");remove.className="danger";remove.addEventListener("click",()=>{if(!confirm("Delete this project?"))return;entries=entries.filter(i=>i.id!==p.id);if(editing===p.id)reset();if(save())feedback.textContent="Project deleted.";render();});
    actions.append(edit,remove);item.append(detail,actions);list.append(item);
  }
}
form.addEventListener("submit",event=>{event.preventDefault();const name=form.elements.name.value.trim(),raw=form.elements.url.value.trim(),url=safeUrl(raw);if(!name){feedback.textContent="Enter a project name.";return;}if(raw&&!url){feedback.textContent="Use a valid http or https URL.";return;}const project={id:editing||crypto.randomUUID(),name,stack:form.elements.stack.value.trim(),status:form.elements.status.value,url};entries=editing?entries.map(p=>p.id===editing?project:p):[project,...entries];const action=editing?"Project updated.":"Project added.";reset();if(save())feedback.textContent=action;render();});
document.querySelector("#cancel").addEventListener("click",()=>{reset();feedback.textContent="Editing cancelled.";});
document.querySelector("#search").addEventListener("input",render);document.querySelector("#filter").addEventListener("change",render);render();
