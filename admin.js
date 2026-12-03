const $ = selector => document.querySelector(selector);
const client = window.supabaseClient;
const loginPanel = $("#login-panel"), inboxPanel = $("#inbox-panel"), loginForm = $("#login-form");
const loginStatus = $("#login-status"), inboxStatus = $("#inbox-status");
const regularList = $("#requests-list"), offList = $("#off-list-requests-list");
const emptyRegular = $("#empty-inbox"), emptyOffList = $("#empty-off-list"), logoutButton = $("#logout-button");
function dateLabel(value){try{return new Date(value).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});}catch{return value||"";}}
function node(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
function setupError(){return "Admin sign-in isn't connected yet. Check the Supabase project URL and public key in supabase-config.js.";}
async function showSession(){
 if(!client){loginPanel.hidden=false;inboxPanel.hidden=true;loginStatus.textContent=setupError();return;}
 const {data:{session},error}=await client.auth.getSession();if(error)loginStatus.textContent=error.message;
 const signedIn=Boolean(session);loginPanel.hidden=signedIn;inboxPanel.hidden=!signedIn;logoutButton.hidden=!signedIn;
 if(signedIn)await loadRequests();
}
loginForm.addEventListener("submit",async event=>{
 event.preventDefault();if(!client){loginStatus.textContent=setupError();return;}
 const button=loginForm.querySelector('button[type="submit"]');button.disabled=true;loginStatus.textContent="Signing in…";
 try{const {error}=await client.auth.signInWithPassword({email:$("#login-email").value.trim(),password:$("#login-password").value});if(error)throw error;loginStatus.textContent="";await showSession();}
 catch(error){loginStatus.textContent=error.message||"Sign-in failed. Check your email and password.";}
 finally{button.disabled=false;}
});
logoutButton.addEventListener("click",async()=>{if(!client)return;logoutButton.disabled=true;const {error}=await client.auth.signOut();logoutButton.disabled=false;if(error){inboxStatus.textContent=error.message;return;}await showSession();});
$("#refresh-requests").addEventListener("click",loadRequests);
function renderRequest(item,isOffList){
 const played=item.status==="Played",card=node("article","request-card"+(played?" request-played":"")+(isOffList?" off-list-card-admin":""));
 if(isOffList)card.append(node("span","off-list-label","OFF-LIST REQUEST"));
 card.append(node("h3","",item.song_title||"Untitled song"),node("p","",item.artist_name||"Artist not provided"));
 card.append(node("p","request-meta","From "+(item.requester_name||"Anonymous")+" · "+dateLabel(item.created_at)));
 const note=String(item.note||"").replace("[OFF-LIST REQUEST]","").trim();if(note)card.append(node("p","request-note","Note: "+note));
 const checkLabel=node("label","request-check"),checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.checked=played;
 checkbox.setAttribute("aria-label","Mark "+(item.song_title||"song")+" as played");checkLabel.append(checkbox,node("span","",played?"Played":"Mark as played"));
 checkbox.addEventListener("change",async()=>{checkbox.disabled=true;try{const {error}=await client.from("song_requests").update({status:checkbox.checked?"Played":"New"}).eq("id",item.id);if(error)throw error;item.status=checkbox.checked?"Played":"New";card.classList.toggle("request-played",checkbox.checked);checkLabel.querySelector("span").textContent=checkbox.checked?"Played":"Mark as played";inboxStatus.textContent=checkbox.checked?"Marked as played.":"Moved back to new requests.";}catch(error){checkbox.checked=!checkbox.checked;inboxStatus.textContent=error.message||"Could not update this request.";}finally{checkbox.disabled=false;}});
 card.append(checkLabel);
 const actions=node("div","request-actions"),remove=node("button","button button-danger","Delete");remove.type="button";
 remove.addEventListener("click",async()=>{if(!window.confirm("Delete “"+(item.song_title||"Untitled song")+"” from "+(item.requester_name||"Anonymous")+"? This cannot be undone."))return;remove.disabled=true;try{const {error}=await client.from("song_requests").delete().eq("id",item.id);if(error)throw error;card.remove();const list=isOffList?offList:regularList;const empty=isOffList?emptyOffList:emptyRegular;empty.hidden=list.children.length!==0;inboxStatus.textContent="Request deleted.";await refreshSummary();}catch(error){inboxStatus.textContent=error.message||"Could not delete request. Check the database delete policy.";remove.disabled=false;}});
 actions.append(remove);card.append(actions);return card;
}
async function refreshSummary(){const {count,error}=await client.from("song_requests").select("id",{count:"exact",head:true});if(error)throw error;$("#inbox-summary").replaceChildren(node("span","counter-pill",(count||0)+" total requests"));}
async function loadRequests(){
 if(!client)return;inboxStatus.textContent="Loading requests…";regularList.replaceChildren();offList.replaceChildren();emptyRegular.hidden=true;emptyOffList.hidden=true;
 try{
  const {data,error}=await client.from("song_requests").select("id,requester_name,song_title,artist_name,note,status,created_at").order("created_at",{ascending:false}).limit(300);if(error)throw error;
  const regular=[],off=[];(data||[]).forEach(item=>{if(String(item.note||"").includes("[OFF-LIST REQUEST]"))off.push(item);else regular.push(item);});
  regular.forEach(item=>regularList.append(renderRequest(item,false)));off.forEach(item=>offList.append(renderRequest(item,true)));
  emptyRegular.hidden=regular.length>0;emptyOffList.hidden=off.length>0;await refreshSummary();inboxStatus.textContent="";
 }catch(error){inboxStatus.textContent=error.message||"Couldn't load requests. Check the song_requests table and permissions.";}
}
if(client)client.auth.onAuthStateChange(()=>{showSession();});
showSession();
