const CINE_MOVIES = [
 {id:"ramayana",poster:"../img/ramayan.jfif",title:"Ramayana",language:"Hindi",genre:"Epic / Mythological",duration:"Check theatre",status:"now",description:"A mythological epic. Confirm the exact title and show listing with the selected theatre.",goldPrice:220},
 {id:"gunmaaster",poster:"../img/gunmaster g9.jfif",title:"Gunmaaster G9",language:"Hindi",genre:"Action / Romance / Thriller",duration:"Check theatre",status:"now",description:"An action and romance title. Confirm its current theatre listing.",goldPrice:220},
 {id:"yeh-prem",poster:"../img/yeh prem mol liya.jfif",title:"Yeh Prem Mol Liya",language:"Hindi",genre:"Drama / Family / Romance",duration:"2h 53m (listing)",status:"now",description:"A family drama. Confirm the current show listing.",goldPrice:220},
 {id:"king-salangpur",poster:"../img/king of salangpur.jfif",title:"King of Salangpur",language:"Gujarati",genre:"Devotional / Drama",duration:"Check theatre",status:"now",description:"A Gujarati devotional drama. Confirm the current show listing.",goldPrice:220},
 {id:"hexed",poster:"../img/hexed.jfif",title:"Hexed",language:"English / Hindi",genre:"Animation / Fantasy",duration:"Check theatre",status:"now",description:"An animated fantasy title. Confirm language and show format.",goldPrice:220},
 {id:"hail-mary",poster:"../img/hail mary.jfif",title:"Hail Mary",language:"Malayalam",genre:"Drama",duration:"Check theatre",status:"now",description:"Confirm the exact film and current theatre listing.",goldPrice:220},
 {id:"drishyam-conclusion",poster:"../img/drishyam.jfif",title:"Drishyam The Conclusion",language:"Hindi",genre:"Thriller / Drama",duration:"Check theatre",status:"now",description:"A suspense drama. Confirm the exact title and current theatre listing.",goldPrice:220},
 {id:"udta-teer",poster:"../img/udta teer.jfif",title:"Udta Teer",language:"Hindi",genre:"Comedy / Drama",duration:"Check theatre",status:"now",description:"Confirm the current theatre listing.",goldPrice:220},
 {id:"pyre",poster:"../img/pure.jfif",title:"Pyre",language:"Hindi",genre:"Drama",duration:"Check theatre",status:"now",description:"A drama title. Confirm the current theatre listing.",goldPrice:220},
 {id:"cosmic-samson",poster:"../img/cismic.jfif",title:"Cosmic Samson",language:"Malayalam",genre:"Drama / Fantasy",duration:"Check theatre",status:"now",description:"Confirm the exact title and current theatre listing.",goldPrice:220},
 {id:"focker-in-law",poster:"../img/focker in law.jfif",title:"Focker-In-Law",language:"English",genre:"Comedy",duration:"Check theatre",status:"now",description:"A comedy title. Confirm the current theatre listing.",goldPrice:220},
 {id:"doraemon",poster:"../img/doraemon.jfif",title:"Doraemon: Castle of the Undersea Devil",language:"Hindi",genre:"Animation / Adventure",duration:"Check theatre",status:"now",description:"An animated adventure. Confirm the current theatre listing.",goldPrice:220},
 {id:"ruff-tuff-kanya",poster:"../img/ruff and taff.jfif",title:"Ruff and Tuff Kanya",language:"Gujarati",genre:"Drama / Romance / Family / Comedy",duration:"2h 8m (listing)",status:"now",description:"A Gujarati family entertainer. Confirm the current theatre listing.",goldPrice:220},
 {id:"godzilla-minus-zero",poster:"../img/godzilaa.jfif",title:"Godzilla Minus Zero",language:"Japanese / English",genre:"Sci-Fi / Action",duration:"Check theatre",status:"now",description:"Confirm the exact title, language and current theatre listing.",goldPrice:220},
 {id:"you-can-see-everything",poster:"../img/you can seeml everything.jfif",title:"You Can See Everything",language:"English",genre:"Drama",duration:"Check theatre",status:"now",description:"Confirm the exact title and current theatre listing.",goldPrice:220}
];
function getMovie(id){return CINE_MOVIES.find(m=>m.id===id)||CINE_MOVIES[0]}
document.addEventListener("DOMContentLoaded",()=>{
 const b=document.getElementById("menuToggle"),n=document.getElementById("mainNav");if(b&&n)b.addEventListener("click",()=>n.classList.toggle("open"));
 const params=new URLSearchParams(location.search),id=params.get("movie")||localStorage.getItem("cineSelectedMovie")||CINE_MOVIES[0].id,m=getMovie(id);localStorage.setItem("cineSelectedMovie",m.id);
 document.title=`${m.title} | CineWorld`;
 document.querySelector(".poster-placeholder").innerHTML=m.poster?`<img class="detail-poster-image" src="${m.poster}" alt="${m.title} poster" onerror="this.onerror=null;this.parentElement.textContent='POSTER UNAVAILABLE'">`:`<div class="poster-missing">POSTER UNAVAILABLE</div>`;
 document.getElementById("movieTitle").textContent=m.title;document.getElementById("movieLanguage").textContent=m.language;document.getElementById("movieGenre").textContent=m.genre;document.getElementById("movieDuration").textContent=m.duration;document.getElementById("movieDescription").textContent=m.description;
 document.getElementById("movieStatus").textContent="Demo movie catalogue. Confirm the title and showtime with your chosen theatre before booking.";
 document.getElementById("moviePrice").innerHTML=`<h2>Ticket Price</h2><p class="starting-price">Starting from <strong>₹200</strong></p><div class="detail-price-list"><span>Silver <b>₹200</b></span><span>Gold <b>₹220</b></span><span>Platinum <b>₹280</b></span></div><small>Final ticket price depends on the seat category selected during booking.</small>`;
 document.getElementById("bookMovieBtn").href=`booking.html?movie=${m.id}#show`;
});
