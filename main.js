let userName = document.getElementById("userName");
let acc = document.getElementById("acc");
let price = document.getElementById("price");
let addBtn = document.getElementById("addBtn");
let tableBody = document.getElementById("tableBody");

// البيانات من localStorage
let data = JSON.parse(localStorage.getItem("accountsData")) || [];

// عرض البيانات
function renderTable() {
  tableBody.innerHTML = "";
  data.forEach((item) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.userName}</td>
      <td>${item.acc}</td>
      <td>${item.total}</td>
    `;
    tableBody.appendChild(row);
  });
}

// تحديث السعر أوتوماتيكياً
acc.addEventListener("input", () => {
  let accounts = parseInt(acc.value) || 0;
  price.value = accounts * 3;
});

addBtn.onclick = () => {
  if (!userName.value || !acc.value) return;

  let entry = {
    userName: userName.value,
    acc: acc.value,
    total: price.value,
  };

  // 1) حفظ في localStorage
  data.push(entry);
  localStorage.setItem("accountsData", JSON.stringify(data));

  // 2) حفظ في data.txt (السيرفر)
  fetch("/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry)
  })
  .then(res => res.json())
  .then(r => console.log(r.message))
  .catch(err => console.error("خطأ بالحفظ في السيرفر:", err));

  renderTable();

  // مسح الحقول
  userName.value = "";
  acc.value = "";
  price.value = "";
};

// عرض بيانات localStorage عند التحميل
renderTable();
