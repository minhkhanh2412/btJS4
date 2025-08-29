let layThongTin = () => {
  let taiKhoan = document.getElementById("tknv").value.trim();
  let hoTen = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let matKhau = document.getElementById("tbMatKhau").value;
  let ngayLam = document.getElementById("datepicker").value;
  let luongCB = document.getElementById("luongCB").value *1;
  let chucVu = document.getElementById("chucvu").value;
  let gioLam = document.getElementById("gioLam").value * 1;

  // let nv = {
  //   taiKhoan: taiKhoan,
  //   hoTen: hoTen,
  //   email: email,
  //   matKhau: matKhau,
  //   ngayLam: ngayLam,
  //   luongCB: luongCB,
  //   chucVu: chucVu,
  //   gioLam: gioLam,
  //   tongLuong: function () {
  //     if (this.chucVu == "Sếp") {
  //       return this.luongCB * 3;
  //     } else if (this.chucVu == "Trưởng phòng") {
  //       return this.luongCB * 2;
  //     } else if (this.chucVu == "Nhân viên") {
  //       return this.luongCB;
  //     }
  //   },
  //   xepLoai: function () {
  //     if (this.chucVu == "Nhân viên") {
  //       if (this.gioLam <= 160) {
  //         return "trung bình";
  //       } else if (this.gioLam < 176) {
  //         return "khá";
  //       } else if (this.gioLam < 192) {
  //         return "giỏi";
  //       } else {
  //         return "xuất sắc";
  //       }
  //     } else {
  //       return "";
  //     }
  //   },
  // };
  let nv= new NhanVien(taiKhoan,hoTen,email,matKhau,ngayLam,luongCB,chucVu,gioLam);
  return nv;
};

let renderNV = (arr) => {
  let contentHTML = "";
  arr.forEach((nv) => {
    contentHTML += `
        <tr>
        <td>${nv.taiKhoan}</td>
        <td>${nv.hoTen}</td>
        <td>${nv.email}</td>
        <td>${nv.ngayLam}</td>
        <td>${nv.chucVu}</td>
        <td>${nv.tongLuong()}</td>
        <td>${nv.xepLoai()}</td>
        <td>
        <button onclick="xoaNV('${nv.taiKhoan}')" class='btn btn-danger'>Xóa</button>
        

        <button onclick='suaNV("${nv.taiKhoan}" )' class='btn btn-warning' data-toggle="modal" data-target="#myModal">Edit</button>
                
        </td>
        
        
        </tr>
        `;
    
  });
  document.getElementById("tableDanhSach").innerHTML = `${contentHTML}`;
};
