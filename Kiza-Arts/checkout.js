/* =====================================
   KIZA ARTS - CHECKOUT SYSTEM
====================================== */


let checkoutCart = JSON.parse(
    localStorage.getItem("kizaCart")
) || [];



const checkoutItems =
document.getElementById("checkoutItems");


const checkoutTotal =
document.getElementById("checkoutTotal");





/* =====================================
   DISPLAY ORDER SUMMARY
====================================== */


function displayCheckout(){


    if(!checkoutItems) return;



    checkoutItems.innerHTML="";


    let total = 0;



    if(checkoutCart.length === 0){


        checkoutItems.innerHTML = `

        <p>
        Your cart is empty.
        </p>

        `;


        checkoutTotal.innerText="$0";

        return;

    }





    checkoutCart.forEach(item=>{


        total += item.price;



        checkoutItems.innerHTML += `

        <div class="checkout-item">


            <h4>
            ${item.title}
            </h4>


            <p>
            $${item.price}
            </p>


        </div>

        `;


    });



    checkoutTotal.innerText =
    "$" + total;



}



displayCheckout();







/* =====================================
   PLACE ORDER
====================================== */


const checkoutForm =
document.getElementById("checkoutForm");



if(checkoutForm){


checkoutForm.addEventListener(
"submit",
function(event){


event.preventDefault();



alert(
"Thank you for your order! Kiza Arts will contact you soon."
);



localStorage.removeItem(
"kizaCart"
);



window.location.href="index.html";



}


);


}