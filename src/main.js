
import './style.css'

import { homepage } from './pages/home.js'
import { productspage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'

function render() {
  const path = window.location.hash

  if (path === '' || path === '#/') {
    homepage()
  }
  else if (path === '#/products') {
    productspage()
  }
  else if (path === '#/cart') {
    cartpage()
  }
  else if (path === '#/admin') {
    adminpage()
  }
  else {
    document.querySelector('#app').innerHTML = `
      <div class="p-10 text-center">
        <h1 class="text-3xl font-bold">404</h1>
        <p class="mt-3">ไม่พบหน้าที่คุณค้นหา</p>
        <a href="#/" class="text-red-600 underline">
          กลับหน้าหลัก
        </a>
      </div>
    `
  }
}

window.addEventListener('hashchange', render)

render()
