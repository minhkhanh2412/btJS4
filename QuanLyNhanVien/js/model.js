class NhanVien{
    constructor(taiKhoan,hoTen,email,matKhau,ngayLam,luongCB,chucVu,gioLam){
      this.taiKhoan= taiKhoan;
    this.hoTen= hoTen;
    this.email= email;
    this.matKhau= matKhau;
    this.ngayLam= ngayLam;
    this.luongCB= luongCB*1;
    this.chucVu= chucVu;
    this.gioLam= gioLam*1;

    }
    tongLuong= function () {
      if (this.chucVu == "Sếp") {
        return this.luongCB * 3;
      } else if (this.chucVu == "Trưởng phòng") {
        return this.luongCB * 2;
      } else if (this.chucVu == "Nhân viên") {
        return this.luongCB;
      }
    };
    xepLoai= function () {
      if (this.chucVu == "Nhân viên") {
        if (this.gioLam <= 160) {
          return "trung bình";
        } else if (this.gioLam < 176) {
          return "khá";
        } else if (this.gioLam < 192) {
          return "giỏi";
        } else {
          return "xuất sắc";
        }
      } else {
        return "";
      }
    };
}