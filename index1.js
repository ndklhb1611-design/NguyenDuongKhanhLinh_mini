let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editingId = null;

const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const btnSubmit = document.getElementById("btnSubmit");
const formTitle = document.getElementById("formTitle");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const totalBadge = document.getElementById("totalBadge");
const listCount = document.getElementById("listCount");
const emptyState = document.getElementById("emptyState");

function renderTable() {
    const keyword = searchInput.value.trim().toLowerCase();
  
    const filteredData = employees.filter(emp => 
        emp.name.toLowerCase().includes(keyword) || emp.email.toLowerCase().includes(keyword)
  );

    if (filteredData.length === 0) {
        tableBody.innerHTML = "";
        emptyState.style.display = "block";
        emptyState.querySelector("p").innerText = keyword ? "Không tìm thấy nhân viên phù hợp." : "Chưa có nhân viên nào.";
  } else {
        emptyState.style.display = "none";
    
        tableBody.innerHTML = filteredData.map((emp, index) => `
        <tr>
            <td>${index + 1}</td>
            <td class="td-name">${emp.name}</td>
            <td>${formatDate(emp.dob)}</td>
            <td class="td-email">${emp.email}</td>
            <td>${emp.address || "---"}</td>
            <td>
                <div class="td-actions">
                <button class="btn btn-sm btn-edit" data-action="edit" data-id="${emp.id}">Sửa</button>
                <button class="btn btn-sm btn-delete" data-action="delete" data-id="${emp.id}">Xóa</button>
                </div>
            </td>
        </tr>
    `).join("");
  }

    totalBadge.innerText = `${employees.length} nhân viên`;
    listCount.innerText = `${filteredData.length} kết quả`;
}

btnSubmit.addEventListener("click", function(e) {
    e.preventDefault(); 

    const name = inputName.value.trim();
    const dob = inputDob.value;
    const email = inputEmail.value.trim();
    const address = inputAddress.value.trim();

    if (!name || !dob || !email) {
        return alert("Vui lòng nhập đầy đủ các thông tin bắt buộc (Tên, Ngày sinh, Email)!");
  }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return alert("Email không hợp lệ!");
  }

    const isEmailExist = employees.some(emp => emp.email === email && emp.id !== editingId);
    if (isEmailExist) {
        return alert("Email này đã tồn tại trong hệ thống!");
  }

    if (editingId) {
        const index = employees.findIndex(emp => emp.id === editingId);
    if (index !== -1) {
        employees[index] = { ...employees[index], name, dob, email, address };
    }
    alert("Cập nhật nhân viên thành công!");
  } else {
        employees.push({
        id: "NV" + Date.now(),
        name,
        dob,
        email,
        address
    });
        alert("Thêm nhân viên thành công!");
  }

    saveAndRefresh();
    resetForm();
});

tableBody.addEventListener("click", function(e) {
    const target = e.target;
    const actionBtn = target.closest('button[data-action]');
    if (!actionBtn) return;

    const id = actionBtn.dataset.id;
    const action = actionBtn.dataset.action;

    if (action === "edit") {
        handleEdit(id);
  } else if (action === "delete") {
        handleDelete(id);
  }
});

function handleEdit(id) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    editingId = id;
    inputName.value = emp.name;
    inputDob.value = emp.dob;
    inputEmail.value = emp.email;
    inputAddress.value = emp.address;
    formTitle.innerText = "Cập nhật nhân viên";
    btnSubmit.innerText = "Lưu thay đổi";
    inputName.focus();
}

function handleDelete(id) {
    const emp = employees.find(e => e.id === id);
    if (emp && confirm(`Bạn có chắc muốn xóa nhân viên [${emp.name}] không?`)) {
        employees = employees.filter(e => e.id !== id);
        saveAndRefresh();
        alert("Xóa nhân viên thành công!");
  }
}

function saveAndRefresh() {
    localStorage.setItem("employees", JSON.stringify(employees));
    renderTable();
}

function resetForm() {
    editingId = null;
    inputName.value = "";
    inputDob.value = "";
    inputEmail.value = "";
    inputAddress.value = "";
    formTitle.innerText = "Thêm nhân viên mới";
    btnSubmit.innerText = "Thêm nhân viên";
}

function formatDate(dateStr) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
}

searchInput.addEventListener("input", renderTable);

const btnReset = document.querySelector(".btn-secondary");
if (btnReset) {
    btnReset.addEventListener("click", function(e) {
        e.preventDefault();
        resetForm();
  });
}

renderTable();