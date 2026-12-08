
export function productspage() {
  document.querySelector('#app').innerHTML = `
    <div class="p-5">

      <h1 class="text-2xl text-red-600">
        สินค้าทั้งหมด
      </h1>

      <p>อุปกรณ์ตกปลาแบรนด์ DAIWA</p>

      <hr class="my-4">

      <h2 class="text-xl text-blue-700">รายการสินค้า</h2>

      <br>

      <img src="https://www.backlash.co.jp/sp/images/item/original/4550133388996-sp1.jpg"
           width="250" height="180" class="object-contain">
      <p>1. รอกสปินนิ่ง DAIWA</p>
      <p>รายละเอียด :  Daiwa 24 Luvias LT (ตระกูล 24 Luvias รุ่นปี 2024 เช่น LT2000D, LT2500S-XH)</p>
      <p>ราคา : 11,200 บาท</p>

      <br>

      <img src="https://www.profishingbrasil.com/cdn/shop/products/DAIWAZILLION10.0SVTW_800x.png?v=1724809503"
           width="250" height="180" class="object-contain">
      <p>2. รอกเบท DAIWA</p>
      <p>รายละเอียด : Daiwa 20 Zillion 10.0 SV TW (มีทั้งรุ่นหมุนขวา 10.0R และหมุนซ้าย 10.0L รอบสูงพิเศษ 10.0:1)</p>
      <p>ราคา : 13,500 บาท</p>

      <br>

      <img src="https://www.sportsmansoutdoorsuperstore.com/prodimages/112895-DEFAULT-l.jpg"
           width="250" height="180" class="object-contain">
      <p>3. คันเบ็ด DAIWA</p>
      <p>รายละเอียด : Savage Gear Custom Predator Trigger (คันเบท 2 ท่อน ด้ามก๊อกเต็ม) หรือคันทรงเดียวกันในตระกูล Daiwa Prorex / Abu Garcia Svartzonker</p>
      <p>ราคา :  7,500 บาท</p>

      <br>

      <img src="https://placehold.co/250x180?text=Fishing+Gear"
           width="250" height="180" class="object-contain">
      <p>4. อุปกรณ์ตกปลา</p>
      <p>รายละเอียด : เหยื่อ กบยางเขียดแต่ง</p>
      <p>ราคา : 100 บาท</p>

      <hr class="my-4">

      <a href="#/" class="text-blue-700 underline">
        กลับหน้าหลัก
      </a>

    </div>
  `
}
