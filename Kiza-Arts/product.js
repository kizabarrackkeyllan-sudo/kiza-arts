/* =====================================
   KIZA ARTS - PRODUCT PAGE
====================================== */


const productTitle =
document.getElementById("artTitle");


const productImage =
document.getElementById("artImage");


const productPrice =
document.getElementById("artPrice");


const productDescription =
document.getElementById("artDescription");



/* =====================================
   GET PRODUCT ID FROM URL
====================================== */


const urlParams =
new URLSearchParams(window.location.search);



const productId =
Number(urlParams.get("id")) || 1;



/* =====================================
   FIND ARTWORK
====================================== */


const product =
artworks.find(
art => art.id === productId
);



/* =====================================
   DISPLAY PRODUCT
====================================== */


if(product){


productTitle.innerText =
product.title;


productImage.src =
product.image;


productImage.alt =
product.title;


productPrice.innerText =
"$" + product.price;


productDescription.innerText =
product.description;



}




/* =====================================
   ADD TO CART BUTTON
====================================== */


const addButton =
document.getElementById(
"addProductCart"
);



if(addButton){


addButton.addEventListener(
"click",
()=>{


let cart =
JSON.parse(
localStorage.getItem("kizaCart")
)
|| [];



cart.push({

title:product.title,

price:product.price

});



localStorage.setItem(
"kizaCart",
JSON.stringify(cart)
);



alert(
product.title +
" added to cart!"
);



}


);


}