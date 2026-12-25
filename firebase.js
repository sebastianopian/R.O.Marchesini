import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, where, orderBy, getDocs, serverTimestamp, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyChDYmIc8Fcs933DeSEMe0szPpIoyhf7dM",
  authDomain: "guestbook-ric.firebaseapp.com",
  projectId: "guestbook-ric",
  storageBucket: "guestbook-ric.firebasestorage.app",
  messagingSenderId: "675831718938",
  appId: "1:675831718938:web:571325dbf6e0b62db09da3"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const messages = collection(db, "messaggi");

function formatDate(ts) {
  if (!ts?.toDate) return "";
  return new Intl.DateTimeFormat("it-IT", {day:"2-digit", month:"2-digit", year:"numeric"}).format(ts.toDate());
}
function el(tag, cls, text) {
  const node=document.createElement(tag);
  if(cls) node.className=cls;
  if(text!==undefined) node.textContent=text;
  return node;
}
async function loadApproved() {
  const target=document.querySelector("#messages");
  if(!target) return;
  target.replaceChildren(el("p","status","Caricamento messaggi…"));
  try {
    const q=query(messages,where("stato","==","approved"),orderBy("data","desc"));
    const snap=await getDocs(q);
    target.replaceChildren();
    if(snap.empty){target.append(el("p","status","Non ci sono ancora messaggi pubblicati."));return;}
    snap.forEach(d=>{
      const v=d.data(), item=el("article","message"), nick=el("strong","",v.nickname||"");
      const body=el("p","",v.testo||"");
      const date=el("time","",formatDate(v.data));
      item.append(nick,body,date);target.append(item);
    });
  } catch(e) {
    target.replaceChildren(el("p","status","Non è stato possibile caricare i messaggi. Riprova più tardi."));
    console.error(e);
  }
}
async function submitGuestbook(ev) {
  ev.preventDefault();
  const form=ev.currentTarget, status=document.querySelector("#submit-status"), button=form.querySelector("button");
  const nickname=form.nickname.value.trim(), testo=form.testo.value.trim(), consent=form.consenso.checked;
  if(!nickname || !testo || !consent) return;
  button.disabled=true; status.textContent="Invio in corso…";
  try {
    await addDoc(messages,{
      nickname, testo, stato:"pending",
      data:serverTimestamp(),
      consenso:true, consensoData:serverTimestamp()
    });
    form.reset(); status.textContent="Messaggio ricevuto. Sarà visibile solo dopo l’approvazione del moderatore.";
  } catch(e) {
    status.textContent="Invio non riuscito. Riprova più tardi.";
    console.error(e);
  } finally { button.disabled=false; }
}
const guestForm=document.querySelector("#guestbook-form");
if(guestForm) { guestForm.addEventListener("submit",submitGuestbook); loadApproved(); }

const loginForm=document.querySelector("#login-form");
const adminArea=document.querySelector("#admin-area");
const loginStatus=document.querySelector("#login-status");
if(loginForm) {
  const pending=document.querySelector("#pending-messages"), published=document.querySelector("#published-messages");
  function renderAdminList(container,snap,showApprove) {
    container.replaceChildren();
    if(snap.empty){container.append(el("p","status","Nessun messaggio."));return;}
    snap.forEach(d=>{
      const v=d.data(), row=el("article","admin-row"), h=el("strong","",v.nickname||"");
      const p=el("p","",v.testo||""); const date=el("small","",formatDate(v.data));
      row.append(h,p,date);
      const actions=el("div","admin-actions");
      if(showApprove) {
        const approve=el("button","","Approva");
        approve.addEventListener("click",async()=>{approve.disabled=true;await updateDoc(doc(db,"messaggi",d.id),{stato:"approved"});await loadAdmin();});
        actions.append(approve);
      }
      const remove=el("button","","Elimina");
      remove.addEventListener("click",async()=>{remove.disabled=true;await deleteDoc(doc(db,"messaggi",d.id));await loadAdmin();});
      actions.append(remove);row.append(actions);container.append(row);
    });
  }
  async function loadAdmin() {
    try {
      const [p,a]=await Promise.all([
        getDocs(query(messages,where("stato","==","pending"),orderBy("data","asc"))),
        getDocs(query(messages,where("stato","==","approved"),orderBy("data","desc")))
      ]);
      renderAdminList(pending,p,true);renderAdminList(published,a,false);
    } catch(e){loginStatus.textContent="Errore nel caricamento. Controlla le regole Firestore.";console.error(e);}
  }
  loginForm.addEventListener("submit",async ev=>{
    ev.preventDefault();loginStatus.textContent="Accesso in corso…";
    try {await signInWithEmailAndPassword(auth,loginForm.email.value.trim(),loginForm.password.value);loginStatus.textContent="";}
    catch(e){loginStatus.textContent="Accesso non riuscito. Verifica email e password.";}
  });
  onAuthStateChanged(auth,user=>{
    if(user){loginForm.hidden=true;adminArea.hidden=false;loadAdmin();}
    else {loginForm.hidden=false;adminArea.hidden=true;}
  });
  document.querySelector("#logout").addEventListener("click",async()=>{await signOut(auth);});
}
