document.addEventListener("DOMContentLoaded", () => {
    const anhMau = document.getElementById("anh-mau");
    const thanhNut = document.getElementById("thanh-nut");

    thanhNut.addEventListener("click", (event) => {
        const nut = event.target.closest("button[data-effect]");
        if (!nut) return;

        thanhNut.querySelectorAll(".nut").forEach((btn) => btn.classList.remove("active"));
        nut.classList.add("active");

        const effect = nut.dataset.effect;
        anhMau.className = `hieu-ung-${effect}`;
    });
});
