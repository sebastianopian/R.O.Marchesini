(()=>{
 const box=document.querySelector("#lightbox");if(!box)return;
 const image=box.querySelector("img"),meta=box.querySelector(".lightbox-meta");
 const close=box.querySelector(".lb-close"),prev=box.querySelector(".lb-prev"),next=box.querySelector(".lb-next");
 let index=0,returnFocus=null;
 function render(){const a=window.ARTWORKS[index];image.src=a.file;image.alt=a.alt;meta.replaceChildren();
 const title=document.createTextNode(a.title||"");const show=document.createElement("span");show.textContent=a.show;
 meta.append(title,show);}
 window.openArtwork=i=>{index=i;returnFocus=document.activeElement;render();box.classList.add("open");close.focus();document.body.style.overflow="hidden";};
 function dismiss(){box.classList.remove("open");document.body.style.overflow="";image.removeAttribute("src");if(returnFocus)returnFocus.focus();}
 function move(n){index=(index+n+window.ARTWORKS.length)%window.ARTWORKS.length;render();}
 close.addEventListener("click",dismiss);prev.addEventListener("click",()=>move(-1));next.addEventListener("click",()=>move(1));
 box.addEventListener("click",e=>{if(e.target===box)dismiss();});
 document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")dismiss();if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1);});
 const home=document.querySelector("[data-lightbox]");
 if(home)home.addEventListener("click",e=>{e.preventDefault();window.openArtwork(Number(home.dataset.lightbox));});
})();
