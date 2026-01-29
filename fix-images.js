const fs = require('fs');

// Đọc db.json
const data = JSON.parse(fs.readFileSync('db.json', 'utf8'));

// Màu sắc cho các category khác nhau
const categoryColors = {
    'Clothes': 'e74c3c/fff',      // Đỏ
    'Electronics': '3498db/fff',  // Xanh dương
    'Shoes': '2ecc71/fff',        // Xanh lá
    'Miscellaneous': '9b59b6/fff' // Tím
};

// Xử lý từng sản phẩm
data.forEach(product => {
    // Lấy màu dựa trên category
    const categoryName = product.category.name;
    const color = categoryColors[categoryName] || 'cccccc/333';

    // Tạo text cho placeholder
    const text = encodeURIComponent(categoryName);

    // Kiểm tra và thay thế URL ảnh
    if (product.images && product.images.length > 0) {
        const imageUrl = product.images[0];

        // Thay thế nếu là imgur hoặc placeimg
        if (imageUrl.includes('i.imgur.com') || imageUrl.includes('placeimg.com')) {
            product.images[0] = `https://placehold.co/600x400/${color}?text=${text}`;
        }
    }

    // Cập nhật category image
    if (product.category.image && product.category.image.includes('i.imgur.com')) {
        const catText = encodeURIComponent(product.category.name);
        const catColor = categoryColors[product.category.name] || 'cccccc/333';
        product.category.image = `https://placehold.co/600x400/${catColor}?text=${catText}`;
    }
});

// Ghi lại file
fs.writeFileSync('db.json', JSON.stringify(data, null, 2), 'utf8');

console.log('✅ Đã cập nhật tất cả URL ảnh thành công!');
console.log(`📊 Tổng số sản phẩm: ${data.length}`);
