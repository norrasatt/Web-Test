let totalItemsCount = 0;
let totalPrice = 0;

function buyHero(index) {
    const rows = document.querySelectorAll("#hero-table-body tr");
    const targetRow = rows[index];
    
    const stockCell = targetRow.querySelector(".stock");
    const priceCell = targetRow.querySelector(".price");
    const amountInput = targetRow.querySelector(".buy-amount");
    const btn = targetRow.querySelector(".btn-order");

    let currentStock = parseInt(stockCell.innerText);
    let itemPrice = parseFloat(priceCell.innerText);
    let buyAmount = parseInt(amountInput.value);

    // ตรวจสอบค่าที่กรอก
    if (isNaN(buyAmount) || buyAmount <= 0) {
        alert("กรุณาระบุจำนวนที่ต้องการซื้อ");
        return;
    }

    if (buyAmount > currentStock) {
        alert("ขออภัย สินค้าในสต็อกไม่พอกับจำนวนที่ระบุ");
        return;
    }

    // ทำการซื้อ
    currentStock -= buyAmount;
    stockCell.innerText = currentStock;

    totalItemsCount += buyAmount;
    totalPrice += (itemPrice * buyAmount);

    if (currentStock === 0) {
        btn.disabled = true;
        btn.innerText = "หมด";
        amountInput.disabled = true;
    }

    calculateMoney();
}

function calculateMoney() {
    let discount = 0;
    const discountRow = document.getElementById("discount-row");

    // ซื้อรวมกันเกิน 5 ชิ้น ลด 10%
    if (totalItemsCount > 5) {
        discount = totalPrice * 0.10;
        discountRow.style.display = "flex";
    } else {
        discountRow.style.display = "none";
    }

    let priceAfterDiscount = totalPrice - discount;
    let vat = priceAfterDiscount * 0.07;
    let grandTotal = priceAfterDiscount + vat;

    document.getElementById("total-items").innerText = totalItemsCount + " รายการ";
    document.getElementById("subtotal").innerText = totalPrice.toFixed(2) + " บาท";
    document.getElementById("discount-amount").innerText = "-" + discount.toFixed(2) + " บาท";
    document.getElementById("vat-amount").innerText = vat.toFixed(2) + " บาท";
    document.getElementById("grand-total").innerText = grandTotal.toLocaleString(undefined, {minimumFractionDigits: 2}) + " บาท";
}

function resetCart() {
    location.reload();
}