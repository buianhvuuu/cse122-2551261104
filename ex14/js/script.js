document.addEventListener("DOMContentLoaded", () => {
    const kyQuan = [
        {
            ten: "1. Vịnh Hạ Long",
            moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
            anh: "images/1-vinh-ha-long.jpg",
            alt: "Vịnh Hạ Long"
        },
        {
            ten: "2. Hang Sơn Đoòng",
            moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
            anh: "images/2-son-doong.jpg",
            alt: "Hang Sơn Đoòng"
        },
        {
            ten: "3. Thác Bản Giốc",
            moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
            anh: "images/3-thac-ban-gioc.jpg",
            alt: "Thác Bản Giốc"
        },
        {
            ten: "4. Fansipan",
            moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
            anh: "images/4-fansipan.jpg",
            alt: "Đỉnh Fansipan"
        },
        {
            ten: "5. Đồng bằng sông Cửu Long",
            moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
            anh: "images/5-mekong.jpg",
            alt: "Đồng bằng sông Cửu Long"
        },
        {
            ten: "6. Động Phong Nha",
            moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
            anh: "images/6-phong-nha.jpg",
            alt: "Động Phong Nha"
        }
    ];

    const luoi = document.getElementById("luoi-ky-quan");
    if (!luoi) return;

    luoi.innerHTML = kyQuan
        .map(
            (item) => `
            <article class="the">
                <img src="${item.anh}" alt="${item.alt}" width="320" height="150">
                <div class="the-noi-dung">
                    <h2>${item.ten}</h2>
                    <p>${item.moTa}</p>
                </div>
            </article>
        `
        )
        .join("");
});
