import data from './products.json'
const arrivalsContainer = document.querySelector('.arrivals__items-wrap')
const productsContainer = document.querySelector('.shop__main-products')
const arrivals = data.arrivals
const products = data.products

function renderArrivals(items, container){
  items.forEach(item => {
    const divElem = document.createElement('div')
    divElem.className = 'product arrivals__product'
    divElem.innerHTML = `  
          <div class="product__top" style="background-image: url(${item.img});">
        <div class="product__new">NEW</div>
                <div class="product__discount">-50%</div>
        <a href="#" class="product__like">
          <svg class="icon product__heart">
          <use href="./img/svgsprite/sprite.symbol.svg#heart"></use>
          </svg>
        </a>
        <button class="product__btn">Add to Cart</button>
      </div>
      <div class="product__bottom">
        <div class="product__title">${item.title}</div>
        <div class="product__prices">
        <div class="product__newprice">$${item.new_price}</div>
        <div class="product__oldprice">$${item.old_price}</div>
      </div>
    </div>
    `
    container.appendChild(divElem)
  });
}

function renderProducts(items, container){
  items.forEach(item => {
    const divElem = document.createElement('div')
    divElem.className = 'product arrivals__product'
    divElem.innerHTML = `  
          <div class="product__top" style="background-image: url(${item.img});">
        <a href="#" class="product__like">
          <svg class="icon product__heart">
          <use href="./img/svgsprite/sprite.symbol.svg#heart"></use>
          </svg>
        </a>
        <button class="product__btn">Add to Cart</button>
      </div>
      <div class="product__bottom">
        <div class="product__title">${item.title}</div>
        <div class="product__price">$${item.price}</div>
    </div>
    `
    container.appendChild(divElem)
  });
}

document.addEventListener('DOMContentLoaded', function() {
  if (arrivalsContainer) {
    renderArrivals(arrivals, arrivalsContainer);
  } 
  if (productsContainer) {
    renderProducts(products, productsContainer);
  } 
});
export default renderProducts;