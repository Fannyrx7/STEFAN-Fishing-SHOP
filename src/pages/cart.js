
export function cartpage() {
  document.querySelector('#app').innerHTML = `
    <div class="p-5">

      <h1 class="text-2xl text-red-600">
        ตะกร้าสินค้า
      </h1>

      <hr class="my-4">

      <p>รายการสินค้าที่เลือกซื้อ</p>

      <br>

      <p>ยังไม่มีสินค้าในตะกร้า</p>

      <p>กรุณาไปเลือกสินค้าก่อน</p>

      <br>

      <a href="#/products" class="text-blue-700 underline">
        ไปเลือกสินค้า
      </a>

      <br><br>

      <a href="#/" class="text-blue-700 underline">
        กลับหน้าหลัก
      </a>

    </div>
  `
}
