let arr=[];

// let dataJson = localStorage.getItem("DSNV");
// arr = JSON.parse(dataJson) || [];

// arr = arr.map(data => {
//     return new NhanVien(
//         data.taiKhoan,
//         data.hoTen,
//         data.email,
//         data.matKhau,
//         data.ngayLam,
//         data.luongCB,
//         data.chucVu,
//         data.gioLam
//     );
// });



let themNV =()=>{
    let nv =layThongTin();
    arr.push(nv);

//     let dataJson = JSON.stringify(arr);
//   localStorage.setItem("DSNV", dataJson);

    
    renderNV(arr);
}


let xoaNV =(taiKhoan)=>{
    console.log("Giá trị nhận vào:", taiKhoan);
    let index= arr.findIndex((nv)=>nv.taiKhoan == taiKhoan);
    if (index !== -1){
         arr.splice(index, 1);
        renderNV(arr);
    }else {
        console.log("khong tim thay");
    }
}

let suaNV =(taiKhoan)=>{
    let index= arr.findIndex((nv)=>nv.taiKhoan==taiKhoan);
    if (index === -1 ){
        console.log("không tìm thấy");
    return;

    }   
    let nv = arr[index];
  console.log("🚀 - sv:", nv);
  document.getElementById("tknv").value = nv.taiKhoan;
  document.getElementById("name").value = nv.hoTen;
  document.getElementById("email").value = nv.email;
  document.getElementById("tbMatKhau").value=nv.matKhau;
  document.getElementById("datepicker").value = nv.ngayLam;
  document.getElementById("luongCB").value  = nv.luongCB;
  document.getElementById("chucvu").value  = nv.chucVu;
  document.getElementById("gioLam").value  = nv.gioLam;
  //------------------------------------------------
  document.getElementById("taiKhoan").disabled = true;
}

let capNhat =()=>{
    let nv =layThongTin();
    let index= arr.findIndex((item)=>item.taiKhoan==nv.taiKhoan);
      if (index !==  -1){
    //tim thay sv can cap nhat
    arr[index]=nv;
    renderNV(arr);
      }

}


let timNV=()=>{
   let loai = document.getElementById("searchName").value.trim().toLowerCase();

  // chuẩn hóa dữ liệu nhập vào
  if (loai === "trung binh") loai = "trung bình";
  else if (loai === "kha") loai = "khá";
  else if (loai === "gioi") loai = "giỏi";
  else if (loai === "xuat sac") loai = "xuất sắc";

  // lọc danh sách theo xếp loại
  let ketQua = arr.filter(nv => nv.xepLoai().toLowerCase() === loai);

  // hiển thị kết quả
  renderNV(ketQua);
}