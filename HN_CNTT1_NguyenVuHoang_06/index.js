const categories = ["Tiểu thuyết", "Kinh tế", "Khoa học", "Lịch sử"];

let bookStore = [
    { id: "B01", name: "Dế Mèn Phiêu Lưu Ký", price: 50000, author: "Tô Hoài", category: "Tiểu thuyết" },
    { id: "B02", name: "Cha Giàu Cha Nghèo", price: 120000, author: "Robert Kiyosaki", category: "Kinh tế" },
    { id: "B03", name: "Lược Sử Thời Gian", price: 150000, author: "Stephen Hawking", category: "Khoa học" },
    { id: "B04", name: "Sapiens", price: 200000, author: "Yuval Noah Harari", category: "Lịch sử" }
];

function showBooks() {
    console.log("===== DANH SÁCH SÁCH =====");
    bookStore.forEach(book => {
        console.log(`ID: ${book.id} | Tên: ${book.name} | Tác giả: ${book.author} | Giá: ${book.price} | Thể loại: ${book.category}`);
    });
}

function addBook() {
    let id = prompt("Nhập ID sách:");
    let name = prompt("Nhập tên sách:");
    let author = prompt("Nhập tác giả:");
    let price = +prompt("Nhập giá sách:");
    let category = prompt("Nhập thể loại (Tiểu thuyết, Kinh tế, Khoa học, Lịch sử):");

    if (bookStore.some(book => book.id === id)) {
        console.log("ID sách đã tồn tại!");
        return;
    }

    if (bookStore.some(book => book.name === name)) {
        console.log("Tên sách đã tồn tại!");
        return;
    }

    if (isNaN(price) || price <= 0) {
        console.log("Giá sách không hợp lệ!");
        return;
    }

    if (!categories.includes(category)) {
        console.log("Thể loại không hợp lệ!");
        return;
    }

    bookStore.push({ id, name, price, author, category });
    console.log("Thêm sách thành công!");
}

function deleteBook() {
    let name = prompt("Nhập tên sách cần xóa:");
    const index = bookStore.findIndex(book => book.name === name);

    if (index === -1) {
        console.log("Không tìm thấy sách!");
        return;
    }

    let confirmDelete = confirm("Bạn có chắc muốn xóa?");
    if (confirmDelete) {
        bookStore.splice(index, 1);
        console.log("Xóa thành công!");
    } else {
        console.log("Đã hủy xóa.");
    }
}

function updateBook() {
    let name = prompt("Nhập tên sách cần sửa:");
    const book = bookStore.find(book => book.name === name);

    if (!book) {
        console.log("Không tìm thấy sách!");
        return;
    }

    let newPrice = +prompt("Nhập giá mới:");
    let newCategory = prompt("Nhập thể loại mới:");

    if (isNaN(newPrice) || newPrice <= 0) {
        console.log("Giá không hợp lệ!");
        return;
    }

    if (!categories.includes(newCategory)) {
        console.log("Thể loại không hợp lệ!");
        return;
    }

    book.price = newPrice;
    book.category = newCategory;

    console.log("Cập nhật thành công!");
}
function findByName() {
    let name = prompt("Hãy tìm tên sách bạn muốn tìm :")
    const book = bookStore.find(book => book.name === name);

    if (!book) {
        console.log("Không tìm thấy sách theo tên.");
    } else {
        console.log(`Sách tìm thấy: ${book.name}, Tác giả: ${book.author}, Giá: ${book.price}`);
    }
}

function findByAuthor() {
    let name = prompt("Hãy tìm tên tác giả của sách mà bạn muốn tìm :")
    const books = bookStore.filter(book => book.author === author);

    if (books.length === 0) {
        console.log("Không tìm thấy sách của tác giả này.");
    } else {
        console.log(`Các sách của ${author}:`);
        books.forEach(book => console.log(`- ${book.name} | Giá: ${book.price}`));
    }
}
function filterByCategory() {
    let category =prompt ("Hãy nhập thể loại sách muốn lọc")
    if (!categories.includes(category)) {
        console.log("Thể loại không hợp lệ!");
        return;
    }

    const books = bookStore.filter(book => book.category === category);

    if (books.length === 0) {
        console.log("Không có sách thuộc thể loại này.");
    } else {
        console.log(`Sách thuộc thể loại ${category}:`);
        books.forEach(book => console.log(`- ${book.name} | Giá: ${book.price}`));
    }
}
function sumPrice() {
    const total = bookStore.reduce((sum, book) => sum + book.price, 0);
    console.log(`Tổng giá trị tồn kho là: ${total} VND`);
}
function sortByPrice() {
    let order = prompt("Bạn muốn sắp xếp theo :\n 1.Tăng dần \n 2.Giảm dần")
    const sorted = [...bookStore];

    if (order === "1") {
        sorted.sort((a, b) => a.price - b.price);
        console.log("Sắp xếp tăng dần:");
    } else {
        sorted.sort((a, b) => b.price - a.price);
        console.log("Sắp xếp giảm dần:");
    }

    console.log(sorted);
}


let choice;
do {
    choice = +prompt(`
1. Hiển thị sách
2. Thêm sách
3. Xóa sách
4. Sửa sách
5.Tìm Sách
6.Lọc sách theo thể loại
7.Tính tổng giá trị Kho
8.Sắp xếp sách theo giá
9.Tìm kiếm sách theo khoảng giá
0. Thoát
Nhập lựa chọn của bạn:`);

    switch (choice) {
        case 1:
            showBooks();
            break;
        case 2:
            addBook();
            break;
        case 3:
            deleteBook();
            break;
        case 4:
            updateBook();
            break;
        case 5:
            let choiceFindBook = +prompt("Hãy nhập cách tìm theo: \n 1.Tên sách \n 2. Tên tác giả");
            if (choiceFindBook === 1) {
                findByName();
            } else if (choiceFindBook === 2) {
                findByAuthor();
            } 
            break;   
        case 6 :
            filterByCategory();
            break;
        case 7 :
            sumPrice();
            break;
        case 8 :
            sortByPrice();
            break;
        case 9:
            break;    
        case 0:
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
    }

} while (choice !== 0);