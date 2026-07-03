let baseURL = "https://jsonplaceholder.typicode.com";

const cl = console.log;

const userForm = document.getElementById("userForm");
const name = document.getElementById("name");
const username = document.getElementById("username");
const email = document.getElementById("email");
const address = document.getElementById("address");
const phone = document.getElementById("phone");
const editBtn = document.getElementById("editBtn");
const updateBtn = document.getElementById("updateBtn");
const cardContainer = document.getElementById("cardContainer");
const spinner = document.getElementById("spinner");

let userArr = [];

function snackbar(msg, icon) {
  swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

let postUrl = `${baseURL}/users`;

function fetchData() {
  spinner.classList.remove("d-none");

  fetch(postUrl, {
    method: "GET",
    headers: {
      "content-type": "application/type",
    },
    body: null,
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new error("error");
      }
    })
    .then((data) => {
      userArr = data;
      userArr.reverse();
      creatCard(userArr);

      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

fetchData();

function creatCard(arr) {
  let result = "";

  arr.forEach((ele, i) => {
    result += `
    <tr id="${ele.id}">
    <td>${userArr.length - i}</td>
    <td>${ele.name}</td>
    <td>${ele.username}</td>
    <td>${ele.email}</td>
    <td>${ele.address.city}</td>
    <td>${ele.phone}</td>
    <td>
    <button class="btn btn-outline-primary"onclick="onEdit(this)"> <i class="fa-solid fa-pen-to-square"></i>
    </button></td>
    <td>
    <button class="btn btn-outline-danger"onclick="onDelete(this)"><i class="fa-solid fa-trash"></i>
    </button></td>
  </tr>
    `;
  });

  cardContainer.innerHTML = result;
}

function onSubmit(eve) {
  eve.preventDefault();

  spinner.classList.remove("d-none");

  let newObj = {
    name: name.value,
    username: username.value,
    email: email.value,
    address: address.value,
    phone: phone.value,
  };

  userArr.push(newObj);

  fetch(postUrl, {
    method: "POST",
    body: JSON.stringify(newObj),
    headers: {
      "content-type": "application/json",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("error");
      }
    })
    .then((data) => {
      newObj.id = data.id;
      creatSingleCard(data);
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function creatSingleCard(data) {
  let tr = document.createElement("tr");

  tr.id = data.id;
  tr.innerHTML = `
  <td>${userArr.length}</td>
  <td>${data.name}</td>
  <td>${data.username}</td>
  <td>${data.email}</td>
  <td>${data.address}</td>
  <td>${data.phone}</td>
  <td>
  <buttonclass="btn btn-outline-primary" onclick="onEdit(this)"> <i class="fa-solid fa-pen-to-square"><i>
  </button></td>
  <td>
  <buttonclass="btn btn-outline-danger" onclick="onDelete(this)"><i class="fa-solid fa-trash"></i>
  </button></td>
  `;
  cardContainer.prepend(tr);
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest("tr").id;
  localStorage.setItem("editId", editId);

  let editUrl = `${postUrl}/${editId}`;

  fetch(editUrl, {
    method: "GET",
    body: null,
    headers: {
      "content-type": "application/json",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("error");
      }
    })
    .then((data) => {
      name.value = data.name;
      username.value = data.username;
      email.value = data.email;
      address.value = data.address.city;
      phone.value = data.phone;

      editBtn.classList.add("d-none");
      updateBtn.classList.remove("d-none");
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateCard() {
  spinner.classList.remove("d-none");

  let updateId = localStorage.getItem("editId");

  let updateObj = {
    name: name.value,
    username: username.value,
    email: email.value,
    address: address.value,
    phone: phone.value,
  };

  let updateUrl = `${postUrl}/${updateId}`;

  fetch(updateUrl, {
    method: "PATCH",
    body: JSON.stringify(updateObj),
    headers: {
      "content-type": "application/json",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("error");
      }
    })
    .then((data) => {
      updateObj.id = data.id;
      updateCardOnUI(data);
      cl(data);
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateCardOnUI(data) {
  let updateId = localStorage.getItem("editId");

  let tr = document.getElementById(updateId);

  let srNo = tr.children[0].innerText;

  tr.id = data.id;
  tr.innerHTML = `
    <td>${srNo}</td>
    <td>${data.name}</td>
    <td>${data.username}</td>
    <td>${data.email}</td>
    <td>${data.address}</td>
    <td>${data.phone}</td>
    <td>
      <button class="btn btn-outline-primary" onclick="onEdit(this)">
        <i class="fa-solid fa-pen-to-square"></i>
      </button>
    </td>
    <td>
      <button class="btn btn-outline-danger" onclick="onDelete(this)">
        <i class="fa-solid fa-trash"></i>
      </button>
    </td>
  `;

  editBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");

  userForm.reset();
}

function onDelete(ele) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      spinner.classList.remove("d-none");

      let deleteId = ele.closest("tr").id;

      let deleteUrl = `${postUrl}/${deleteId}`;

      fetch(deleteUrl, {
        method: "DELETE",
        body: null,
        headers: {
          "content-type": "application/json",
        },
      })
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          document.getElementById(deleteId).remove();
          snackbar(`User delete with ID ${deleteId} successfully`, "success");
        })
        .catch((err) => {
          snackbar(err, "error");
        })
        .finally(() => {
          spinner.classList.add("d-none");
        });
    } else {
      spinner.classList.add("d-none");
    }
  });
}

userForm.addEventListener("submit", onSubmit);

updateBtn.addEventListener("click", updateCard);
