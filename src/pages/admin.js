
export function adminpage() {
  document.querySelector('#app').innerHTML = `
    <div class="p-5">

      <h1 class="text-2xl text-red-600">
        หน้าแอดมิน
      </h1>

      <hr class="my-4">

      <h2 class="text-xl text-blue-700">
        จัดการสินค้า DAIWA
      </h2>

   

      <p>ระบบจัดการสินค้าจะพัฒนาเพิ่มเติมในภายหลัง นะจ้ะ:3</p>

      <hr class="my-4">

      <a href="#/" class="text-blue-700 underline">
        กลับหน้าหลัก
      </a>

    </div>
  `
}
