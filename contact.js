    let contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event){

        event.preventDefault();

        alert("Thank you for your feedback! Your message has been submitted successfully.");

        contactForm.reset();

    });

//option B
// let contactForm = document.getElementById("contactForm");
// let popup = document.getElementById("popup");

// contactForm.addEventListener("submit", function(event){

//     event.preventDefault();

//     popup.style.display = "block";

//     contactForm.reset();

//     setTimeout(function(){
//         popup.style.display = "none";
//     }, 3000);

// });