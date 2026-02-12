// Declare a variable called products 
// and load the content of the products.json file into it
const products = await(await fetch("products.json")).json();

function renderHtml(chosenSortOrder = 'price-ascending') {

  // Declare a variable html that is a string tha initially
  // only has a small dropdown (select) for sorting choice
  // that we add more content to, in order to build html
  // that shows a product list
  let html = `
    <label>
      Sortera:
      <select>
        <option value="price-ascending">Pris (lågt till högt)</option>
        <option value="price-descending">Pris (högt till lågt)</option>
      </select>
    </label>
  `;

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

  // Set the correct value on the select for sort order
  document.querySelector("select").value = chosenSortOrder;

  // Add an event listener to the select/dropdown
  document.querySelector("select").addEventListener('change', event => {
    sortProducts(event.target.value);
  });

}

function sortProducts(sortOrder) {
  // sort the products (the array of objects)
  products.sort((a, b) => sortOrder === 'price-ascending' ?
    a.priceSEK - b.priceSEK : b.priceSEK - a.priceSEK);
  // render the html again based on the products array
  renderHtml(sortOrder);
}

sortProducts('price-ascending');
renderHtml();