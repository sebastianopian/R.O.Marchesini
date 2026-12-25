const grid=document.querySelector("#gallery-grid");
window.ARTWORKS.forEach((art,i)=>{
 const figure=document.createElement("figure");figure.className="artwork";
 const link=document.createElement("a");link.href="#";link.setAttribute("aria-label",art.title?`Apri ${art.title}`:"Apri opera senza titolo");
 link.addEventListener("click",e=>{e.preventDefault();window.openArtwork(i);});
 const img=document.createElement("img");img.src=art.file;img.alt=art.alt;img.loading="lazy";img.decoding="async";
 const caption=document.createElement("figcaption");caption.textContent=art.title;
 const show=document.createElement("span");show.textContent=art.show;caption.append(show);
 link.append(img,caption);figure.append(link);grid.append(figure);
});
