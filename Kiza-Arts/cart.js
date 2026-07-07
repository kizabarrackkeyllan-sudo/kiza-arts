/* =====================================
   KIZA ARTS - CART SYSTEM
====================================== */


let cart = JSON.parse(
    localStorage.getItem("kizaCart")
) || [];



const cartItems =
document.getElementById("cartItems");


const cartTotal =
document.getElementById("cartTotal");





/* =====================================
   DISPLAY CART
====================================== */


function displayCart(){


    if(!cartItems) return;


    cartItems.innerHTML="";


    let total = 0;



    if(cart.length === 0){


        cartItems.innerHTML = `

        <div class="empty-cart">

            <h3>Your cart is empty</h3>

            <p>
            Start exploring our artworks.
            </p>

            <a href="index.html#gallery"
            class="btn-primary">

            Browse Artworks

            </a>

        </div>

        `;


        cartTotal.innerText="$0";


        return;


    }




    cart.forEach((item,index)=>{


        total += item.price;



        cartItems.innerHTML += `


        <div class="cart-item">


            <div>

                <h3>
                ${item.title}
                </h3>

                <p>
                $${item.price}
                </p>

            </div>



            <button
            onclick="removeItem(${index})">

            Remove

            </button>



        </div>


        `;


    });



    cartTotal.innerText =
    "$" + total;


}





/* =====================================
   REMOVE ITEM
====================================== */


function removeItem(index){


    cart.splice(index,1);


    localStorage.setItem(
        "kizaCart",
        JSON.stringify(cart)
    );


    displayCart();


}




displayCart();