document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-viec");
    const input = document.getElementById("nhap-viec");
    const danhSachEl = document.getElementById("danh-sach");
    const chanTrangEl = document.getElementById("chan-trang");

    let congViec = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, ten: "Làm bài tập CSS Grid", done: false },
        { id: 3, ten: "Quay video OBS nộp bài", done: false }
    ];

    function capNhatDem() {
        const chuaXong = congViec.filter((v) => !v.done).length;
        chanTrangEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
    }

    function ketXuat() {
        danhSachEl.innerHTML = "";
        congViec.forEach((viec) => {
            const li = document.createElement("li");
            if (viec.done) li.classList.add("done");

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";

            li.addEventListener("click", (e) => {
                if (e.target === nutXoa) return;
                viec.done = !viec.done;
                ketXuat();
            });

            nutXoa.addEventListener("click", () => {
                congViec = congViec.filter((item) => item.id !== viec.id);
                ketXuat();
            });

            li.append(oKiem, tenViec, nutXoa);
            danhSachEl.appendChild(li);
        });
        capNhatDem();
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const ten = input.value.trim();
        if (!ten) return;

        congViec.push({
            id: Date.now(),
            ten,
            done: false
        });
        input.value = "";
        ketXuat();
    });

    ketXuat();
});
