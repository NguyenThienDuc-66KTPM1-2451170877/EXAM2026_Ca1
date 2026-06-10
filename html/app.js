const tbody = document.querySelector("table tbody");

function formatCurrency(num) {
    return num.toLocaleString("vi-VN") + " đ";
}
products.forEach((product, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${formatCurrency(product.price)}</td>
        <td>
            <span class="badge rounded-pill ${product.status === "Còn hàng" ? "bg-success" : "bg-danger"}">
                ${product.status}
            </span>
        </td>
    `;

    tbody.appendChild(tr);
});