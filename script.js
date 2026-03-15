const listEmployees = [];
//  Khai bao element
let inputName = document.getElementById("fullName");
let inputEmail = document.getElementById("email");
let inputBirthDay = document.getElementById("dateOfBirth");
let inputPos = document.getElementById("position");
let buttonAdd = document.getElementById("submit-btn");
let errorFullName = document.getElementById("error-fullName");
let errorEmail = document.getElementById("error-email");
let errorBirthDay = document.getElementById("error-dateOfBirth");
let errorPosition = document.getElementById("error-position");
let buttonConfirmUpdate = document.getElementById("submit-update")
let buttonCancel = document.getElementById("cancel-edit-btn");
let numOfEmployees= document.getElementById("footer-count")

// Chức năng 2: Hiển thị danh sách nhân viên
// Render danh sách nhân viên từ mảng dữ liệu vào bảng
// Mỗi nhân viên hiển thị đầy đủ thông tin trên một hàng
// Ngày sinh được format sang định dạng dd/mm/yyyy
// Hiển thị nút Sửa và Xóa cho mỗi nhân viên
const renderEmployees = () => {
  let list = document.getElementById("employee-tbody");
    list.innerHTML=""
  listEmployees.forEach((el) => {
    let tr = document.createElement("tr");

    tr.innerHTML = `
                <td>${el.id}</td>
                <td>${el.name}</td>
                <td>${el.email}</td>
                <td>${el.birthDay}</td>
                <td>${el.position}</td>
                <td><button class="btn-edit btn btn-sm" onclick="updateEmployee(${el.id})">Sửa</button> <button class="btn-delete btn btn-sm" onclick="deleteEmployee(${el.id})">Xóa</button></td>
                `;
    list.appendChild(tr)
  });
};

// Chức năng 1: Thêm nhân viên mới
// •  Người dùng điền đầy đủ thông tin vào form
// •  Click nút "Thêm Nhân Viên" để thêm vào danh sách
// •  Validation:
// o  Tất cả các trường đều bắt buộc (không được để trống)
// o  Email phải đúng định dạng (có @ và domain)
// o  Hiển thị thông báo lỗi nếu validation không thành công
// •  Sau khi thêm thành công:
// o  Xóa nội dung trong form
// o  Cập nhật bảng danh sách
// o  Cập nhật số lượng nhân viên ở footer
// o  ID tự động tăng
let idOrigin = 0;
const addEmployee = () => {
  errorFullName.innerText = "";
  errorEmail.innerText = "";
  errorBirthDay.innerText = "";
  errorPosition.innerText = "";
  if (inputName.value == "") {
    errorFullName.innerText = "Họ và tên không được để trống";
  }
  let arrayValueEmail = inputEmail.value.split("@");
  let validEmail = true;
  if (inputEmail.value == "") {
    errorEmail.innerText = "Email không được để trống";
  } else if (arrayValueEmail[1] != "gmail.com" || arrayValueEmail[0] == "") {
    errorEmail.innerText = "Email không hợp lệ";
    validEmail = false;
  } else if (inputEmail.value.includes(" ")) {
    errorEmail.innerText = "Email không hợp lệ";
    validEmail = false;
  } else {
    errorEmail.innerText = "";
  }
  let yearInput = inputBirthDay.value.split("-")[0];
  let yearCurrent = new Date().getFullYear() - yearInput;
  let validYear = true;
  if (inputBirthDay.value == "") {
    errorBirthDay.innerText = "Ngày sinh không được để trống";
    validYear = false;
  } else if (yearCurrent < 0) {
    errorBirthDay.innerText = "Ngày sinh không hợp lệ";
    validYear = false;
  } else if (yearCurrent < 18) {
    errorBirthDay.innerText = "Chưa đủ 18 tuổi";
    validYear = false;
  }
  if (inputPos.value == "") {
    errorPosition.innerText = "Chức vụ không được để trống";
  }

  if (inputPos.value != "" && inputBirthDay.value != "" && inputEmail.value != "" && inputName.value != "" && validEmail && validYear
  ) {
    idOrigin++;
    let employee = {
      id: idOrigin,
      name: inputName.value,
      email: inputEmail.value,
      birthDay: inputBirthDay.value.split("-").reverse().join("/"),
      position: inputPos.value,
    };
    listEmployees.push(employee);
    inputName.value = ""
    inputEmail.value = ""
    inputBirthDay.value = ""
    inputPos.value = ""
    renderEmployees();
  }
  statisticsEmployees()
};

buttonAdd.addEventListener("click", (e) => {
  e.preventDefault();
  addEmployee();
});

// Chức năng 3: Sửa thông tin nhân viên
// •  Click nút "Sửa" để chuyển sang chế độ chỉnh sửa
// •  Form được điền sẵn thông tin hiện tại của nhân viên
// •  Tiêu đề form đổi thành "Chỉnh Sửa Nhân Viên"
// •  Nút submit đổi thành "Cập Nhật"
// •  Hiển thị nút "Hủy" để hủy chỉnh sửa
// •  Scroll tự động lên form
// •  Validation: Giống như khi thêm mới
// •  Sau khi cập nhật: Render lại bảng và reset form
    const updateEmployee=(idUpdate)=>{
        let indexUpdate=listEmployees.findIndex((employee)=>{
            return employee.id==idUpdate
        })
        inputName.value=listEmployees[indexUpdate].name
        inputEmail.value=listEmployees[indexUpdate].email
        inputBirthDay.value=listEmployees[indexUpdate].birthDay.split("/").reverse().join("-")
        inputPos.value=listEmployees[indexUpdate].position
        buttonConfirmUpdate.style.display="inline"
        buttonAdd.style.display="none"
        buttonCancel.style.display="inline"

        // click update
        buttonConfirmUpdate.addEventListener("click",(e)=>{
            e.preventDefault()
            listEmployees[indexUpdate].name=inputName.value
            listEmployees[indexUpdate].email=inputEmail.value
            listEmployees[indexUpdate].birthDay=inputBirthDay.value.split("-").reverse().join("/")
            listEmployees[indexUpdate].position=inputPos.value
            inputName.value = ""
            inputEmail.value = ""
            inputBirthDay.value = ""
            inputPos.value = ""
            buttonConfirmUpdate.style.display="none"
            buttonAdd.style.display="inline"
            buttonCancel.style.display="none"
            renderEmployees()
        })
        // click cancel
        buttonCancel.addEventListener("click",()=>{
            inputName.value = ""
            inputEmail.value = ""
            inputBirthDay.value = ""
            inputPos.value = ""
            buttonConfirmUpdate.style.display="none"
            buttonAdd.style.display="inline"
            buttonCancel.style.display="none"
            renderEmployees()
        })
        statisticsEmployees()
    }

// Chức năng 4: Xóa nhân viên
// Click nút "Xóa" để xóa nhân viên
// Hiển thị hộp thoại xác nhận với tên nhân viên
// Sau khi xác nhận: Xóa khỏi mảng và render lại bảng
// Cập nhật số lượng nhân viên ở footer
// Nếu đang sửa nhân viên bị xóa: Reset form về chế độ thêm mới
    const deleteEmployee=(idDelete)=>{
        let indexDelete=listEmployees.findIndex((employee)=>{
            return employee.id===idDelete
        })
        if(confirm(`Bạn có chắc muốn xóa nhân viên ${listEmployees[indexDelete].name} không?`)){
            listEmployees.splice(indexDelete,1)
            renderEmployees()
        }else{
            alert("Đã hủy xóa")
        }
        statisticsEmployees()
    }
// Chức năng 6: Cập nhật thống kê
// Tự động đếm và hiển thị tổng số nhân viên
// Cập nhật mỗi khi có thay đổi (thêm/xóa)
    const statisticsEmployees=()=>{
        let totalEmployees=listEmployees.length
        numOfEmployees.innerText=`Tổng số nhân viên: ${totalEmployees}`
    }
