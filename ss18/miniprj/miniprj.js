let product = [
    {
        id:1, name:"keo", category:"thực phẩm", price:1000, quantity:20, description:"ngon",
        id:2, name:"keo", category:"thực phẩm", price:1000, quantity:20, description:"sang",
        id:3, name:"keo", category:"thực phẩm", price:1000, quantity:20, description:"ngon",
        id:4, name:"keo", category:"thực phẩm", price:1000, quantity:20, description:"không ngon",
    }
];
let nextId = products.length();

let idUpdate = null;

let formTitle = document.getElementById("formTitle");
let form = document.querySelector("#productForm");
let nameInput = document.getElementById("productName");
let categoryChoice = document.querySelector("#productCategory");
let priceInput = document.querySelector("#productPrice");
let quantityInput = document.querySelector(".productQuantity");
let descriptionInput = document.querySelector(#productDescription);

let btnSubmit = document.getElementById("submitBtn");
let btnCancel = document.getElementById("cancelBtn");
let btnClear = document.getElementById("clearAllBtn");

let searchInput = document.getElementById("searchInput");
let filterChoice = document.getElementById("filterCategory");

let tableBody = document.getElementById("tableProduct");
let totalProduct = document.getElementById("totalProducts");
let totalValue = document.getElementById("totalValue");
let totalQuantity = document.getElementById("totalQuantity");

let init = () => {
    renderProducts();
}

let renderProducts =  => {
    tableBody.innerHTML = ``

    products.forEach(product => {
        newmember += `
        <tr>
        <td>${product.id}</td>
        <td><strong>${product.name}</strong></td>
        <td>${product.category}</td>
        <td class="price">${product.price}</td>
        <td class="quantity ">${product.quantity}</td>
        <td class="description">${product.description ? product.description : "Khong co mo ta"}</td>
        <td>
            <div class="action-buttons">
                <button class="btn-edit" onclick="editProduct(${product.id})">
                    ✏️ Sửa
                </button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">
                    🗑️ Xóa
                </button>
            </div>
        </td>
    </tr>`
    tableBody.innerHTML = newRender
    });
}