import"./assets/modulepreload-polyfill-B5Qt9EMX.js";import{S as h,i as n}from"./assets/vendor-5ObWk2rO.js";const y="25016149-459cc745d60a20aa9a47a0430",g="https://pixabay.com/api/",l=document.querySelector("#search-form"),i=document.querySelector(".gallery"),c=document.querySelector("#loader");let p=new h(".gallery a",{captionsData:"alt",captionDelay:250});l.addEventListener("submit",r=>{r.preventDefault();const a=r.target.elements.query.value.trim();if(a===""){n.error({message:"Please enter a search term!"});return}i.innerHTML="",c.style.display="block";const t=new URLSearchParams({key:y,q:a,image_type:"photo",orientation:"horizontal",safesearch:"true"});fetch(`${g}?${t}`).then(e=>{if(!e.ok)throw new Error(e.status);return e.json()}).then(e=>{if(e.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!"});return}const s=e.hits.map(o=>u(o)).join("");i.innerHTML=s,p.refresh()}).catch(e=>{n.error({message:"Something went wrong. Please try again later."}),console.error(e)}).finally(()=>{c.style.display="none",l.reset()})});function u({webformatURL:r,largeImageURL:a,tags:t,likes:e,views:s,comments:o,downloads:m}){return`
    <li class="gallery-item">
      <a class="gallery-link" href="${a}">
        <img class="gallery-image" src="${r}" alt="${t}" />
      </a>
      <div class="info">
        <p><b>Likes:</b> ${e}</p>
        <p><b>Views:</b> ${s}</p>
        <p><b>Comments:</b> ${o}</p>
        <p><b>Downloads:</b> ${m}</p>
      </div>
    </li>
  `}
//# sourceMappingURL=odev.js.map
