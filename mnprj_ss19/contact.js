let contacts = [
  {
    name: "Nguyễn Văn An",
    phone: "0901234567",
    email: "nguyenvanan@email.com",
  },
  {
    name: "Trần Thị Bình",
    phone: "0912345678",
    email: "tranthibinh@email.com",
  },
  { name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" },
  {
    name: "Phạm Thị Dung",
    phone: "0934567890",
    email: "phamthidung@email.com",
  },
  { name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com" },
];

let editingIndex = -1;

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const submitBtn = form.querySelector(".btn-add");
const tbody = document.getElementById("contact-tbody");

function renderContacts() {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button type="button" class="btn-edit" onclick="editContact(${index})">Sửa</button>
          <button type="button" class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (editingIndex === -1) {
    contacts.push({ name, phone, email });
    alert("Thêm danh bạ thành công!");
  } else {
    contacts[editingIndex] = { name, phone, email };
    alert("Cập nhật danh bạ thành công!");

    editingIndex = -1;
    submitBtn.textContent = "Thêm";
  }

  form.reset();
  renderContacts();
});

window.editContact = function (index) {
  const contact = contacts[index];

  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  submitBtn.textContent = "Cập nhật";
  editingIndex = index;
};

window.deleteContact = function (index) {
  if (confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
    contacts.splice(index, 1);
    alert("Xóa liên hệ thành công!");

    if (editingIndex === index) {
      form.reset();
      editingIndex = -1;
      submitBtn.textContent = "Thêm";
    }

    renderContacts();
  }
};

renderContacts();
