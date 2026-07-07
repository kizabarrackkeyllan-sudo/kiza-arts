/* =====================================
   KIZA ARTS - SCRIPT.JS
   PART 1
====================================== */


/* =====================================
   ARTWORK DATABASE
====================================== */


const artworks = [
    {
        title:"Beautiful Portrait",
        category:"portrait",
        price:120,
        image:"images/artworks/art1.jpg"
    },

    {
        title:"Young Lady Sketch",
        category:"portrait",
        price:150,
        image:"images/artworks/art2.jpg"
    },

    {
        title:"Majestic Lion",
        category:"animals",
        price:180,
        image:"images/artworks/art3.jpg"
    },

    {
        title:"Running Horse",
        category:"animals",
        price:170,
        image:"images/artworks/art4.jpg"
    },

    {
        title:"Mountain Escape",
        category:"nature",
        price:130,
        image:"images/artworks/art5.jpg"
    },

    {
        title:"Historic Building",
        category:"architecture",
        price:210,
        image:"images/artworks/art6.jpg"
    }
];



/* =====================================
   LOAD ARTWORKS INTO GALLERY
====================================== */


const galleryGrid = document.getElementById("galleryGrid");


function displayArtworks(items){

    if(!galleryGrid) return;


    galleryGrid.innerHTML="";


    items.forEach(art=>{


        galleryGrid.innerHTML += `

        <div class="art-card ${art.category}">


            <img src="${art.image}" alt="${art.title}">


            <div class="art-info">


                <h3>${art.title}</h3>


                <div class="rating">
                    ★★★★★
                </div>


                <p>$${art.price}</p>


                <button class="buy-btn"
                onclick="addToCart('${art.title}',${art.price})">

                Add to Cart

                </button>


            </div>


        </div>

        `;


    });


}



displayArtworks(artworks);<div class="art-buttons">

<a href="artwork.html?id=${art.id}" class="view-btn">

View Details

</a>


<button class="buy-btn"
onclick="addToCart('${art.title}',${art.price})">

Add to Cart

</button>

</div>





/* =====================================
   CATEGORY FILTER
====================================== */


const filterButtons =
document.querySelectorAll(".filter-btn");



filterButtons.forEach(button=>{


button.addEventListener("click",()=>{


    document.querySelector(".filter-btn.active")
    ?.classList.remove("active");


    button.classList.add("active");


    const filter =
    button.dataset.filter;



    if(filter==="all"){

        displayArtworks(artworks);

    }

    else{

        const filtered =
        artworks.filter(
            art=>art.category===filter
        );


        displayArtworks(filtered);

    }


});


});/* =====================================
   SHOPPING CART SYSTEM
====================================== */


let cart = JSON.parse(localStorage.getItem("kizaCart")) || [];



function addToCart(title, price){


    const item = {

        title:title,
        price:price

    };


    cart.push(item);


    saveCart();


    updateCartCount();


    alert(title + " added to cart!");



}




function saveCart(){

    localStorage.setItem(
        "kizaCart",
        JSON.stringify(cart)
    );

}




function updateCartCount(){


    const cartCount =
    document.getElementById("cartCount");


    if(cartCount){

        cartCount.innerText =
        cart.length;

    }


}



updateCartCount();





/* =====================================
   SEARCH SYSTEM
====================================== */


const searchInput =
document.getElementById("searchInput");



if(searchInput){


searchInput.addEventListener(
"keyup",
()=>{


const value =
searchInput.value.toLowerCase();



const results =
artworks.filter(art=>


art.title
.toLowerCase()
.includes(value)


);



displayArtworks(results);



});


}





/* =====================================
   DARK MODE
====================================== */


const darkModeBtn =
document.getElementById("darkModeBtn");



if(darkModeBtn){


darkModeBtn.addEventListener(
"click",
()=>{


document.body.classList.toggle(
"light-mode"
);



});


}





/* =====================================
   MOBILE MENU
====================================== */


const menuBtn =
document.querySelector(".menu-btn");


const navLinks =
document.querySelector(".nav-links");



if(menuBtn){


menuBtn.addEventListener(
"click",
()=>{


navLinks.classList.toggle(
"active"
);



});


}




/* =====================================
   CLOSE MOBILE MENU
====================================== */


document.querySelectorAll(
".nav-links a"
)
.forEach(link=>{


link.addEventListener(
"click",
()=>{


navLinks.classList.remove(
"active"
);


});


});