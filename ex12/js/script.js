document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-lich");
    const inputNgay = document.getElementById("ngay");
    const inputThang = document.getElementById("thang");
    const inputNam = document.getElementById("nam");

    const hienThiNam = document.getElementById("hien-thi-nam");
    const hienThiThang = document.getElementById("hien-thi-thang");
    const hienThiNgay = document.getElementById("hien-thi-ngay");
    const hienThiThu = document.getElementById("hien-thi-thu");
    const loiChao = document.getElementById("loi-chao");

    function capNhatLoiChao() {
        const gio = new Date().getHours();
        if (gio < 12) {
            loiChao.textContent = "Chào buổi sáng!";
        } else if (gio < 18) {
            loiChao.textContent = "Chào buổi chiều!";
        } else {
            loiChao.textContent = "Chào buổi tối!";
        }
    }

    function capNhatToLich(ngay, thang, nam) {
        const date = new Date(nam, thang - 1, ngay);
        const thuFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

        hienThiNam.textContent = date.getFullYear();
        hienThiThang.textContent = `Tháng ${date.getMonth() + 1}`;
        hienThiNgay.textContent = date.getDate();
        hienThiThu.textContent = thuFormatter.format(date);
    }

    capNhatLoiChao();
    capNhatToLich(
        parseInt(inputNgay.value, 10),
        parseInt(inputThang.value, 10),
        parseInt(inputNam.value, 10)
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const ngay = parseInt(inputNgay.value, 10);
        const thang = parseInt(inputThang.value, 10);
        const nam = parseInt(inputNam.value, 10);

        if (!Number.isNaN(ngay) && !Number.isNaN(thang) && !Number.isNaN(nam)) {
            capNhatToLich(ngay, thang, nam);
        }
    });
});
