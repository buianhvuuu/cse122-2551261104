document.addEventListener("DOMContentLoaded", () => {
    const gio1 = document.getElementById("gio-1");
    const gio2 = document.getElementById("gio-2");
    const phut1 = document.getElementById("phut-1");
    const phut2 = document.getElementById("phut-2");
    const giay1 = document.getElementById("giay-1");
    const giay2 = document.getElementById("giay-2");
    const loiChao = document.getElementById("loi-chao");

    function layDuongDanSo(chuSo) {
        return `images/0${chuSo}.gif`;
    }

    function capNhat() {
        const now = new Date();
        const gio = now.getHours();
        const phut = now.getMinutes();
        const giay = now.getSeconds();

        gio1.src = layDuongDanSo(Math.floor(gio / 10));
        gio2.src = layDuongDanSo(gio % 10);

        phut1.src = layDuongDanSo(Math.floor(phut / 10));
        phut2.src = layDuongDanSo(phut % 10);

        giay1.src = layDuongDanSo(Math.floor(giay / 10));
        giay2.src = layDuongDanSo(giay % 10);

        if (gio < 12) {
            loiChao.textContent = "Chào buổi sáng";
        } else if (gio < 18) {
            loiChao.textContent = "Chào buổi chiều";
        } else {
            loiChao.textContent = "Chào buổi tối";
        }
    }

    capNhat();
    setInterval(capNhat, 1000);
});
