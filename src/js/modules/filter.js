import arrivals from './arrivals'
import data from './products.json'
const categories = document.querySelectorAll('.shop__filter-item-label');
const productsContainer = document.querySelector('.shop__main-products')
const checkboxes = document.querySelectorAll('.shop__filter-item-checkbox');

import renderProducts  from './arrivals';

let activeCategory = 'rooms-all'
let activePrice = 'price-all'
let filteredData;

function renderFilteredProducts() {
  let result = data.products

  // Фільтр по категорії
  if (activeCategory !== 'rooms-all') {
    result = result.filter(card => card.categories.includes(activeCategory))
  }

  // Фільтр по ціні
  result = getProductsByPrice(result, activePrice)

  filteredData = result
  productsContainer.innerHTML = ''

  if (result.length === 0) {
    productsContainer.innerHTML = '<p class="no-data">No data available</p>'
  } else {
    renderProducts(result, productsContainer)
  }
}

function getProductsByPrice(products, priceId) {
  switch (priceId) {
    case 'price-1': return products.filter(p => p.price >= 0 && p.price <= 99.99)
    case 'price-2': return products.filter(p => p.price >= 100 && p.price <= 199.99)
    case 'price-3': return products.filter(p => p.price >= 200 && p.price <= 299.99)
    case 'price-4': return products.filter(p => p.price >= 300 && p.price <= 399.99)
    case 'price-5': return products.filter(p => p.price >= 400)
    default: return products
  }
}

function setupCategoryFilters() {
  const categoryCheckboxes = document.querySelectorAll(
    '.shop__category-list input[type="checkbox"]'
  )

  categoryCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      categoryCheckboxes.forEach(cb => {
        if (cb !== checkbox) cb.checked = false
      })

      activeCategory = checkbox.id
      renderFilteredProducts()
    })
  })
}

function setupPriceFilters() {
  const priceCheckboxes = document.querySelectorAll(
    '.shop__price-list input[type="checkbox"]'
  )
  priceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      priceCheckboxes.forEach(cb => {
        if (cb !== checkbox) cb.checked = false
      })

      activePrice = checkbox.id
      renderFilteredProducts()
    })
  })
}

// Ініціалізація
setupCategoryFilters()
setupPriceFilters()
renderFilteredProducts()
