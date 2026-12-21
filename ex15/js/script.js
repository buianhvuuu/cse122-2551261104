document.addEventListener("DOMContentLoaded", () => {
    const phepTinhEl = document.getElementById("phep-tinh");
    const ketQuaEl = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    let bieuThuc = "";

    function capNhatManHinh(giaTriKetQua = "0") {
        phepTinhEl.textContent = bieuThuc || "0";
        ketQuaEl.textContent = giaTriKetQua;
    }

    function tinhBieuThuc(chuoi) {
        const chuanHoa = chuoi
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
            throw new Error("Biểu thức không hợp lệ");
        }

        const ketQua = Function(`"use strict"; return (${chuanHoa})`)();
        if (typeof ketQua !== "number" || !Number.isFinite(ketQua)) {
            throw new Error("Lỗi phép tính");
        }
        return Number.isInteger(ketQua) ? String(ketQua) : String(Number(ketQua.toFixed(6)));
    }

    banPhim.addEventListener("click", (event) => {
        const nut = event.target.closest("button");
        if (!nut) return;

        const action = nut.dataset.action;
        const value = nut.dataset.value;

        if (action === "clear") {
            bieuThuc = "";
            capNhatManHinh("0");
            return;
        }

        if (action === "equals") {
            if (!bieuThuc) return;
            try {
                const ketQua = tinhBieuThuc(bieuThuc);
                ketQuaEl.textContent = ketQua;
                bieuThuc = ketQua;
            } catch {
                ketQuaEl.textContent = "Lỗi";
            }
            return;
        }

        if (value) {
            bieuThuc += value;
            phepTinhEl.textContent = bieuThuc;
        }
    });
});
