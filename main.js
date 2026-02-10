// Declare a variable called products 
// and load the content of the products.json file into it
let products = await(await fetch("products.json")).json();

// Declare a variable html that is an empty string initally
// that we add content to to build html that we will than
// add to the web page
let html = "";

// Loop through the products
// and build the html (store in the html string)
for (let product of products) {
  html += `
    <article>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><b>Price:</b> ${product.priceSEK} SEK</p>
      <img src="${product.imagePath}">
    </article>
  `;
}

// Grab the main tag/element and replace its contents
// with our freshly built html
document.querySelector("main").innerHTML = html;