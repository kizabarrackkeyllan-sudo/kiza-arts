/* =====================================
   KIZA ARTS - CONTACT FORM
====================================== */


const contactForm =
document.getElementById("contactForm");



if(contactForm){


contactForm.addEventListener(
"submit",
function(event){


event.preventDefault();



alert(
"Thank you for contacting Kiza Arts! We will reply soon."
);



contactForm.reset();



}


);


}