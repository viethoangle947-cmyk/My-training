let menu = ["Trà sữa truyền thống", "Trà sữa matcha", "Trà sữa socola"];
let gia = [25000, 30000, 30000];
let gioHang = [0, 0, 0];
const btn = document.querySelector("#orderBtn");
const result = document.querySelector("#result");
const cancelBtn = document.querySelector("#cancelBtn");
function tinhTien(tongLy, tongTien) {
  if (tongLy >= 5) {
    return tongTien * 0.8;
  } else if (tongLy >= 3) {
    return tongTien * 0.9;
  }
  return tongTien;
}
btn.addEventListener("click", function() {
  let viTri = document.querySelector("#chonMon").selectedIndex - 1;
  if (viTri < 0) {
    result.textContent = "Anh chọn món trước đã nha!";
    return;
  }
  gioHang[viTri] = gioHang[viTri] + 1;
  let tongLy = 0;
  let tongTien = 0;
  for (let i = 0; i < gioHang.length; i++) {
    tongLy = tongLy + gioHang[i];
    tongTien = tongTien + gioHang[i] * gia[i];
  }
  let total = tinhTien(tongLy, tongTien);
  let noiDung = "Bạn đã đặt:<br>";
  for (let i = 0; i < gioHang.length; i++) {
    if (gioHang[i] > 0) {
      noiDung = noiDung + menu[i] + ": " + gioHang[i] + " ly<br>";
    }
  }
  noiDung = noiDung + "Tổng: " + total.toLocaleString("vi-VN") + "đ";
  result.innerHTML = noiDung;
});
cancelBtn.addEventListener("click", function() {
  gioHang = [0, 0, 0];
  result.textContent = "Bạn đã đặt: 0 ly - Tổng: 0đ";
  gioHang[viTri] = gioHang[viTri] + 1;
  localStorage.getItem("gioHang", JSON.stringify(gioHang));
});
let chonMon = document.querySelector("#chonMon");
chonMon.addEventListener("change", function() {
  let viTri = chonMon.selectedIndex - 1;
  if (viTri < 0) {
    btn.textContent = "Đặt trà sữa";
    return;
  }
  btn.textContent = "Đặt trà sữa (" + gia[viTri].toLocaleString("vi-VN") + "đ)";
});
let menuList = document.querySelector("#menuList");
let text = "";
for (let i = 0; i < menu.length; i++) {
  text = text + `<li><span class="menu-name">${menu[i]}</span><span class="menu-price">${gia[i].toLocaleString("vi-VN")}đ</span></li>`;
}
menuList.innerHTML = "<ul>" + text + "</ul>";
