TECHSTORE - WEBSITE THUONG MAI DIEN TU DEMO (MO RONG SAN PHAM)

1. DANH MUC SAN PHAM
- 41 san pham demo, chia thanh 5 nhom: Laptop, Dien thoai, May tinh bang, Man hinh, Phu kien.
- Laptop: ASUS, Lenovo, HP, Acer, Dell, MSI, Apple.
- Dien thoai: Samsung, Redmi, POCO, Apple, OPPO, vivo, realme.
- May tinh bang: Apple, Samsung, Redmi.
- Man hinh: LG, Samsung, Dell.
- Phu kien: Logitech, Razer, Sony, Anker, Xiaomi, Kingston, Ugreen, TP-Link.
- Co loc theo danh muc, loc theo thuong hieu, tim kiem va sap xep theo gia/ten.

2. CAC TRANG
- index.html: Trang chu, danh sach san pham, tim kiem, loc va sap xep.
- product.html: Chi tiet san pham, thong so, chon so luong, them vao gio, mua ngay.
- cart.html: Gio hang, tang/giam so luong, xoa san pham, ap dung ma giam gia.
- checkout.html: Form thong tin nguoi nhan va phuong thuc thanh toan demo.
- order-success.html: Xac nhan dat hang.
- orders.html: Lich su don hang tren trinh duyet.
- assets/css/style.css: Giao dien responsive.
- assets/js/app.js: Du lieu 42 san pham va xu ly chuc nang.

3. CHAY THU
Mo index.html bang trinh duyet hoac chay qua Apache. Website demo nay khong can Database. Gio hang va don hang luu trong localStorage cua trinh duyet.

4. DUA LEN UBUNTU WORKER01 VA WORKER02
Giai nen file ZIP tren Windows. Dung WinSCP chuyen TOAN BO noi dung thu muc techstore_ecommerce vao /var/www/html/ tren ca hai Worker. Phai copy ca thu muc assets.
Tren moi Worker chay:
  sudo chown -R www-data:www-data /var/www/html
  sudo systemctl restart apache2

5. KIEM TRA
- http://192.168.100.101
- http://192.168.100.103
- Sau khi cau hinh Nginx: http://192.168.100.200

6. LUU Y
- Hay truy cap thong qua mot dia chi Nginx (vi du http://192.168.100.200) de gio hang va lich su don hang duoc giu cung mot origin tren trinh duyet.
- Don hang chi duoc luu tren trinh duyet hien tai, khong gui len may chu va khong dong bo giua nhieu nguoi dung.
- Thanh toan la mo phong; khong co giao dich tien that.
- Gia san pham, thong so va danh gia la du lieu minh hoa phuc vu hoc tap, khong phai bang gia/cau hinh duoc xac nhan tu nha ban le.
- Hinh anh tai tu Unsplash; can Internet de hien thi. Hinh anh mang tinh minh hoa, co the khong trung khop chinh xac model san pham. Neu anh khong tai duoc, trang hien anh thay the TECHSTORE.
- Day la front-end demo, chua phai he thong thuong mai dien tu san sang kinh doanh.
