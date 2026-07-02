const quotes = [
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },

    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },

    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },

    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },

    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    }
];

let quote = document.getElementById("quote");

let author = document.getElementById("author");

let generateBtn = document.getElementById("generateBtn");

let copyBtn = document.getElementById("copyBtn");


// Generate Random Quote

generateBtn.addEventListener("click", function(){

    let randomNumber = Math.floor(Math.random() * quotes.length);

    quote.innerText = '"' + quotes[randomNumber].text + '"';

    author.innerText = quotes[randomNumber].author;

});




copyBtn.addEventListener("click", function(){

    let fullQuote = quote.innerText + " - " + author.innerText;

    navigator.clipboard.writeText(fullQuote);

    alert("Quote copied successfully!");

});

// let quote = document.getElementById("quote");
// let author = document.getElementById("author");
// let generateBtn = document.getElementById("generateBtn");

// generateBtn.addEventListener("click", function(){

//     let randomNumber = Math.floor(Math.random() * quotes.length);

//     quote.innerText = quotes[randomNumber].text;

//     author.innerText = quotes[randomNumber].author;

// });