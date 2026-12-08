
export function homepage() {
  document.querySelector('#app').innerHTML = `
    <div class="p-5">

      <h1 class="text-3xl text-red-600">
       STEFAN Fishing SHOP
      </h1>

      <p>ร้านขายอุปกรณ์ตกปลา</p>

      <hr class="my-4">

      
    <p>เว็บไซต์ร้าน STEFAN Fishing SHOP</p>
      <p>เรามีอุปกรณ์ตกปลาหลายชนิดให้เลือกซื้อ</p>

      <br>

      <a href="#/products" class="text-red-700 underline">
        คลิกดูสินค้า
      </a>

      <h2 class="mt-8 text-xl">
        สินค้าของเรา
      </h2>

      <div class="mt-4">

        <p>🎣 รอก</p>
        <p>🎣 คันเบ็ด</p>
        <p>🧰 อุปกรณ์</p>

      </div>

      <br>
      <hr>

      <p class="mt-4">
        STEFAN Fishing SHOP
      </p>

    </div>
  `
}
