const PRODUCTS = [
    // LAPTOP
    {
        id: 'asus-vivobook-15',
        name: 'ASUS Vivobook 15 X1504',
        brand: 'ASUS',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 13990000,
        oldPrice: 15490000,
        tag: 'Bán chạy',
        rating: '★★★★★',
        reviews: 36,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop học tập và văn phòng với thiết kế mỏng nhẹ, màn hình 15.6 inch và cấu hình cân bằng cho công việc hằng ngày.',
        specs: {
            'Thương hiệu': 'ASUS',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '15.6 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'asus-tuf-a15',
        name: 'ASUS TUF Gaming A15',
        brand: 'ASUS',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 22990000,
        oldPrice: 24990000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 29,
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop gaming với thiết kế bền bỉ, phù hợp chơi game, học lập trình và xử lý đồ họa.',
        specs: {
            'Thương hiệu': 'ASUS',
            'CPU': 'AMD Ryzen 7',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '15.6 inch 144Hz'
        }
    },
    {
        id: 'asus-rog-strix-g16',
        name: 'ASUS ROG Strix G16',
        brand: 'ASUS',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 35990000,
        oldPrice: 37990000,
        tag: 'Hiệu năng cao',
        rating: '★★★★★',
        reviews: 18,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop hiệu năng cao dành cho game thủ và người dùng cần sức mạnh xử lý đồ họa.',
        specs: {
            'Thương hiệu': 'ASUS ROG',
            'CPU': 'Intel Core i7',
            'RAM': '16GB',
            'Lưu trữ': '1TB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '16 inch 165Hz'
        }
    },
    {
        id: 'lenovo-ideapad-slim3',
        name: 'Lenovo IdeaPad Slim 3',
        brand: 'Lenovo',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 12490000,
        oldPrice: 13990000,
        tag: '-11%',
        rating: '★★★★★',
        reviews: 25,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop phổ thông gọn nhẹ cho sinh viên, học trực tuyến và công việc văn phòng.',
        specs: {
            'Thương hiệu': 'Lenovo',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '15.6 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'lenovo-loq-15',
        name: 'Lenovo LOQ 15 Gaming',
        brand: 'Lenovo',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 21990000,
        oldPrice: 23990000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 31,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop gaming tầm trung với hiệu năng mạnh, phù hợp chơi game và sáng tạo nội dung.',
        specs: {
            'Thương hiệu': 'Lenovo',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '15.6 inch 144Hz'
        }
    },
    {
        id: 'lenovo-thinkpad-e14',
        name: 'Lenovo ThinkPad E14',
        brand: 'Lenovo',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 18990000,
        oldPrice: 20490000,
        tag: 'Văn phòng',
        rating: '★★★★☆',
        reviews: 17,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
        description: 'Dòng laptop hướng đến công việc với bàn phím thoải mái, thiết kế gọn và độ bền cao.',
        specs: {
            'Thương hiệu': 'Lenovo ThinkPad',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '14 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'hp-15s',
        name: 'HP 15s – Laptop văn phòng',
        brand: 'HP',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 12990000,
        oldPrice: 14490000,
        tag: '-10%',
        rating: '★★★★☆',
        reviews: 22,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop HP màn hình lớn, phù hợp học tập, làm việc văn phòng và giải trí cơ bản.',
        specs: {
            'Thương hiệu': 'HP',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '15.6 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'hp-victus-15',
        name: 'HP Victus 15 Gaming',
        brand: 'HP',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 20990000,
        oldPrice: 22990000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 27,
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop gaming HP có thiết kế hiện đại, đáp ứng nhu cầu chơi game và học tập kỹ thuật.',
        specs: {
            'Thương hiệu': 'HP Victus',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '15.6 inch 144Hz'
        }
    },
    {
        id: 'acer-aspire-5',
        name: 'Acer Aspire 5',
        brand: 'Acer',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 11990000,
        oldPrice: 13490000,
        tag: 'Giá tốt',
        rating: '★★★★☆',
        reviews: 20,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop Acer cho nhu cầu học tập và văn phòng, cấu hình ổn định trong tầm giá.',
        specs: {
            'Thương hiệu': 'Acer',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '15.6 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'acer-nitro-v15',
        name: 'Acer Nitro V 15 Gaming',
        brand: 'Acer',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 19990000,
        oldPrice: 21990000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 33,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop gaming Nitro với màn hình tần số quét cao và card đồ họa rời.',
        specs: {
            'Thương hiệu': 'Acer Nitro',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '15.6 inch 144Hz'
        }
    },
    {
        id: 'dell-inspiron-15',
        name: 'Dell Inspiron 15',
        brand: 'Dell',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 16990000,
        oldPrice: 18490000,
        tag: 'Văn phòng',
        rating: '★★★★☆',
        reviews: 16,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop Dell cho công việc văn phòng, học tập và đa nhiệm hằng ngày.',
        specs: {
            'Thương hiệu': 'Dell',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Màn hình': '15.6 inch FHD',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'msi-thin-15',
        name: 'MSI Thin 15 Gaming',
        brand: 'MSI',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 21490000,
        oldPrice: 23490000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 14,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=85',
        description: 'Laptop MSI thiết kế gaming gọn nhẹ, phù hợp chơi game và làm việc sáng tạo.',
        specs: {
            'Thương hiệu': 'MSI',
            'CPU': 'Intel Core i5',
            'RAM': '16GB',
            'Lưu trữ': '512GB SSD',
            'Đồ họa': 'NVIDIA GeForce RTX',
            'Màn hình': '15.6 inch 144Hz'
        }
    },
    {
        id: 'macbook-air-m2',
        name: 'Apple MacBook Air M2',
        brand: 'Apple',
        category: 'laptop',
        categoryName: 'Laptop',
        price: 24990000,
        oldPrice: 26990000,
        tag: 'Mỏng nhẹ',
        rating: '★★★★★',
        reviews: 41,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85',
        description: 'MacBook Air thiết kế mỏng nhẹ, hoạt động êm và phù hợp học tập, văn phòng, sáng tạo nội dung.',
        specs: {
            'Thương hiệu': 'Apple',
            'Chip': 'Apple M2',
            'RAM': '8GB',
            'Lưu trữ': '256GB SSD',
            'Màn hình': '13.6 inch Liquid Retina',
            'Bảo hành': '12 tháng'
        }
    },
    // SMARTPHONES
    {
        id: 'samsung-galaxy-a55',
        name: 'Samsung Galaxy A55 5G',
        brand: 'Samsung',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 8990000,
        oldPrice: 9990000,
        tag: 'Bán chạy',
        rating: '★★★★★',
        reviews: 52,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại Samsung màn hình Super AMOLED, camera đa dụng và kết nối 5G.',
        specs: {
            'Thương hiệu': 'Samsung',
            'Màn hình': 'Super AMOLED 6.6 inch',
            'RAM': '8GB',
            'Bộ nhớ': '128GB',
            'Camera': 'Chính 50MP',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'samsung-galaxy-s24fe',
        name: 'Samsung Galaxy S24 FE',
        brand: 'Samsung',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 14990000,
        oldPrice: 16990000,
        tag: 'Cận cao cấp',
        rating: '★★★★★',
        reviews: 38,
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại Samsung dòng cao cấp với màn hình đẹp, hiệu năng mạnh và camera đa dụng.',
        specs: {
            'Thương hiệu': 'Samsung',
            'Màn hình': 'Dynamic AMOLED 2X',
            'RAM': '8GB',
            'Bộ nhớ': '256GB',
            'Kết nối': '5G',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'samsung-galaxy-a16',
        name: 'Samsung Galaxy A16',
        brand: 'Samsung',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 4290000,
        oldPrice: 4690000,
        tag: 'Phổ thông',
        rating: '★★★★☆',
        reviews: 26,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại phổ thông với màn hình lớn, pin dung lượng tốt và giao diện thân thiện.',
        specs: {
            'Thương hiệu': 'Samsung',
            'Màn hình': 'Super AMOLED 6.7 inch',
            'RAM': '6GB',
            'Bộ nhớ': '128GB',
            'Pin': '5000mAh',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'redmi-note-14',
        name: 'Xiaomi Redmi Note 14',
        brand: 'Redmi',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 5290000,
        oldPrice: 5790000,
        tag: 'Giá tốt',
        rating: '★★★★★',
        reviews: 47,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại Redmi tập trung vào màn hình, pin và trải nghiệm sử dụng hằng ngày.',
        specs: {
            'Thương hiệu': 'Redmi',
            'Màn hình': 'AMOLED',
            'RAM': '8GB',
            'Bộ nhớ': '128GB',
            'Pin': '5110mAh',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'redmi-14c',
        name: 'Xiaomi Redmi 14C',
        brand: 'Redmi',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 2990000,
        oldPrice: 3290000,
        tag: 'Tiết kiệm',
        rating: '★★★★☆',
        reviews: 34,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại phổ thông màn hình lớn, phù hợp liên lạc, học tập và giải trí cơ bản.',
        specs: {
            'Thương hiệu': 'Redmi',
            'Màn hình': '6.88 inch',
            'RAM': '6GB',
            'Bộ nhớ': '128GB',
            'Pin': '5160mAh',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'poco-x7-pro',
        name: 'POCO X7 Pro 5G',
        brand: 'POCO',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 8990000,
        oldPrice: 9990000,
        tag: 'Hiệu năng cao',
        rating: '★★★★★',
        reviews: 43,
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại POCO hướng đến hiệu năng, chơi game và giải trí với màn hình tần số quét cao.',
        specs: {
            'Thương hiệu': 'POCO',
            'Màn hình': 'AMOLED 120Hz',
            'RAM': '12GB',
            'Bộ nhớ': '256GB',
            'Kết nối': '5G',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'poco-m6',
        name: 'POCO M6',
        brand: 'POCO',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 3490000,
        oldPrice: 3890000,
        tag: 'Phổ thông',
        rating: '★★★★☆',
        reviews: 19,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại POCO giá dễ tiếp cận, đáp ứng tốt nhu cầu cơ bản và giải trí.',
        specs: {
            'Thương hiệu': 'POCO',
            'Màn hình': '6.79 inch',
            'RAM': '6GB',
            'Bộ nhớ': '128GB',
            'Pin': '5030mAh',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'iphone-15',
        name: 'Apple iPhone 15',
        brand: 'Apple',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 17990000,
        oldPrice: 19990000,
        tag: 'Ưu đãi',
        rating: '★★★★★',
        reviews: 57,
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
        description: 'iPhone với thiết kế cao cấp, camera chất lượng và hệ sinh thái Apple.',
        specs: {
            'Thương hiệu': 'Apple',
            'Màn hình': 'Super Retina XDR 6.1 inch',
            'Chip': 'A16 Bionic',
            'Bộ nhớ': '128GB',
            'Camera': 'Camera kép 48MP',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'oppo-reno-12f',
        name: 'OPPO Reno12 F 5G',
        brand: 'OPPO',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 7990000,
        oldPrice: 8490000,
        tag: 'Thiết kế đẹp',
        rating: '★★★★☆',
        reviews: 23,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại OPPO có thiết kế nổi bật, camera chân dung và kết nối 5G.',
        specs: {
            'Thương hiệu': 'OPPO',
            'Màn hình': 'AMOLED 120Hz',
            'RAM': '8GB',
            'Bộ nhớ': '256GB',
            'Kết nối': '5G',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'vivo-v40-lite',
        name: 'vivo V40 Lite',
        brand: 'vivo',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 6990000,
        oldPrice: 7490000,
        tag: 'Mới',
        rating: '★★★★☆',
        reviews: 15,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại vivo tập trung vào thiết kế mỏng nhẹ, camera và thời lượng pin.',
        specs: {
            'Thương hiệu': 'vivo',
            'Màn hình': 'AMOLED',
            'RAM': '8GB',
            'Bộ nhớ': '256GB',
            'Pin': '5000mAh',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'realme-13',
        name: 'realme 13+ 5G',
        brand: 'realme',
        category: 'phone',
        categoryName: 'Điện thoại',
        price: 7490000,
        oldPrice: 7990000,
        tag: '5G',
        rating: '★★★★☆',
        reviews: 18,
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
        description: 'Điện thoại realme với hiệu năng tốt trong tầm giá, màn hình mượt và sạc nhanh.',
        specs: {
            'Thương hiệu': 'realme',
            'Màn hình': 'AMOLED 120Hz',
            'RAM': '8GB',
            'Bộ nhớ': '256GB',
            'Kết nối': '5G',
            'Bảo hành': '12 tháng'
        }
    },
    // TABLETS
    {
        id: 'ipad-10',
        name: 'Apple iPad 10.9 inch',
        brand: 'Apple',
        category: 'tablet',
        categoryName: 'Máy tính bảng',
        price: 8990000,
        oldPrice: 9990000,
        tag: 'Học tập',
        rating: '★★★★★',
        reviews: 28,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
        description: 'Máy tính bảng Apple phục vụ học tập, ghi chú, xem phim và làm việc nhẹ.',
        specs: {
            'Thương hiệu': 'Apple',
            'Màn hình': '10.9 inch',
            'Chip': 'A14 Bionic',
            'Bộ nhớ': '64GB',
            'Kết nối': 'Wi-Fi',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'samsung-tab-s9fe',
        name: 'Samsung Galaxy Tab S9 FE',
        brand: 'Samsung',
        category: 'tablet',
        categoryName: 'Máy tính bảng',
        price: 9490000,
        oldPrice: 10490000,
        tag: 'Kèm bút',
        rating: '★★★★★',
        reviews: 21,
        image: 'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=900&q=85',
        description: 'Máy tính bảng Samsung màn hình lớn, hỗ trợ bút S Pen, phù hợp học tập và giải trí.',
        specs: {
            'Thương hiệu': 'Samsung',
            'Màn hình': '10.9 inch',
            'RAM': '6GB',
            'Bộ nhớ': '128GB',
            'Phụ kiện': 'S Pen',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'redmi-pad-pro',
        name: 'Xiaomi Redmi Pad Pro',
        brand: 'Redmi',
        category: 'tablet',
        categoryName: 'Máy tính bảng',
        price: 6990000,
        oldPrice: 7490000,
        tag: 'Màn hình lớn',
        rating: '★★★★☆',
        reviews: 14,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
        description: 'Máy tính bảng màn hình lớn cho học trực tuyến, xem phim và giải trí gia đình.',
        specs: {
            'Thương hiệu': 'Redmi',
            'Màn hình': '12.1 inch',
            'RAM': '8GB',
            'Bộ nhớ': '256GB',
            'Pin': '10000mAh',
            'Bảo hành': '12 tháng'
        }
    },
    // MONITORS
    {
        id: 'lg-monitor-24',
        name: 'Màn hình LG 24 inch IPS',
        brand: 'LG',
        category: 'monitor',
        categoryName: 'Màn hình',
        price: 2490000,
        oldPrice: 2790000,
        tag: 'Văn phòng',
        rating: '★★★★★',
        reviews: 20,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
        description: 'Màn hình LG 24 inch tấm nền IPS phù hợp học tập, làm việc và giải trí.',
        specs: {
            'Thương hiệu': 'LG',
            'Kích thước': '24 inch',
            'Độ phân giải': 'Full HD',
            'Tấm nền': 'IPS',
            'Tần số quét': '100Hz',
            'Bảo hành': '24 tháng'
        }
    },
    {
        id: 'samsung-odyssey-g5',
        name: 'Samsung Odyssey G5 27 inch',
        brand: 'Samsung',
        category: 'monitor',
        categoryName: 'Màn hình',
        price: 5990000,
        oldPrice: 6490000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 16,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
        description: 'Màn hình gaming Samsung kích thước lớn, tần số quét cao và hình ảnh mượt.',
        specs: {
            'Thương hiệu': 'Samsung',
            'Kích thước': '27 inch',
            'Độ phân giải': 'QHD',
            'Tấm nền': 'VA',
            'Tần số quét': '165Hz',
            'Bảo hành': '24 tháng'
        }
    },
    {
        id: 'dell-p2422h',
        name: 'Dell P2422H 24 inch',
        brand: 'Dell',
        category: 'monitor',
        categoryName: 'Màn hình',
        price: 4290000,
        oldPrice: 4690000,
        tag: 'Làm việc',
        rating: '★★★★☆',
        reviews: 12,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
        description: 'Màn hình Dell thiết kế công thái học, phù hợp góc làm việc và văn phòng.',
        specs: {
            'Thương hiệu': 'Dell',
            'Kích thước': '24 inch',
            'Độ phân giải': 'Full HD',
            'Tấm nền': 'IPS',
            'Kết nối': 'HDMI, DisplayPort',
            'Bảo hành': '36 tháng'
        }
    },
    // ACCESSORIES
    {
        id: 'logitech-mx-keys',
        name: 'Bàn phím Logitech MX Keys Mini',
        brand: 'Logitech',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 1990000,
        oldPrice: 2290000,
        tag: 'Văn phòng',
        rating: '★★★★★',
        reviews: 23,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
        description: 'Bàn phím không dây nhỏ gọn, gõ êm, phù hợp làm việc trên nhiều thiết bị.',
        specs: {
            'Thương hiệu': 'Logitech',
            'Kết nối': 'Bluetooth',
            'Thiết kế': 'Mini không dây',
            'Pin': 'Sạc USB-C',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'razer-blackwidow',
        name: 'Bàn phím cơ Razer BlackWidow',
        brand: 'Razer',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 2490000,
        oldPrice: 2790000,
        tag: 'Gaming',
        rating: '★★★★★',
        reviews: 18,
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85',
        description: 'Bàn phím cơ gaming với đèn RGB, phù hợp chơi game và setup máy tính.',
        specs: {
            'Thương hiệu': 'Razer',
            'Kết nối': 'USB',
            'Đèn nền': 'RGB',
            'Layout': 'Full size',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'logitech-g304',
        name: 'Chuột Logitech G304 Lightspeed',
        brand: 'Logitech',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 790000,
        oldPrice: 990000,
        tag: 'Bán chạy',
        rating: '★★★★★',
        reviews: 39,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
        description: 'Chuột gaming không dây nhỏ gọn, cảm biến chính xác và thời lượng pin tốt.',
        specs: {
            'Thương hiệu': 'Logitech',
            'Kết nối': 'Lightspeed Wireless',
            'DPI': 'Tối đa 12000',
            'Nút': '6 nút',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'razer-deathadder',
        name: 'Chuột Razer DeathAdder Essential',
        brand: 'Razer',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 490000,
        oldPrice: 590000,
        tag: 'Gaming',
        rating: '★★★★☆',
        reviews: 28,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
        description: 'Chuột gaming công thái học, phù hợp chơi game và sử dụng máy tính hằng ngày.',
        specs: {
            'Thương hiệu': 'Razer',
            'Kết nối': 'USB',
            'DPI': 'Tối đa 6400',
            'Thiết kế': 'Công thái học',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'sony-wh-ch520',
        name: 'Tai nghe Sony WH-CH520',
        brand: 'Sony',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 1090000,
        oldPrice: 1290000,
        tag: 'Không dây',
        rating: '★★★★★',
        reviews: 32,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
        description: 'Tai nghe Bluetooth chụp tai, pin lâu, phù hợp nghe nhạc và học trực tuyến.',
        specs: {
            'Thương hiệu': 'Sony',
            'Kết nối': 'Bluetooth',
            'Thời lượng pin': 'Lên đến 50 giờ',
            'Micro': 'Tích hợp',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'anker-soundcore',
        name: 'Tai nghe Anker Soundcore',
        brand: 'Anker',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 690000,
        oldPrice: 790000,
        tag: 'Giá tốt',
        rating: '★★★★☆',
        reviews: 19,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
        description: 'Tai nghe không dây nhỏ gọn, phù hợp nghe nhạc, gọi điện và di chuyển.',
        specs: {
            'Thương hiệu': 'Anker Soundcore',
            'Kết nối': 'Bluetooth',
            'Micro': 'Tích hợp',
            'Sạc': 'USB-C',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'xiaomi-watch-s3',
        name: 'Đồng hồ Xiaomi Watch S3',
        brand: 'Xiaomi',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 2490000,
        oldPrice: 2790000,
        tag: 'Theo dõi sức khỏe',
        rating: '★★★★☆',
        reviews: 17,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
        description: 'Đồng hồ thông minh theo dõi hoạt động, luyện tập và thông báo từ điện thoại.',
        specs: {
            'Thương hiệu': 'Xiaomi',
            'Màn hình': 'AMOLED',
            'Kết nối': 'Bluetooth',
            'Theo dõi': 'Hoạt động và luyện tập',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'logitech-c920',
        name: 'Webcam Logitech C920',
        brand: 'Logitech',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 1690000,
        oldPrice: 1890000,
        tag: 'Học trực tuyến',
        rating: '★★★★★',
        reviews: 13,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
        description: 'Webcam phục vụ học trực tuyến, họp video và livestream cơ bản.',
        specs: {
            'Thương hiệu': 'Logitech',
            'Độ phân giải': 'Full HD 1080p',
            'Kết nối': 'USB',
            'Micro': 'Âm thanh nổi',
            'Bảo hành': '24 tháng'
        }
    },
    {
        id: 'kingston-ssd-1tb',
        name: 'SSD Kingston NV2 1TB',
        brand: 'Kingston',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 1690000,
        oldPrice: 1890000,
        tag: 'Nâng cấp PC',
        rating: '★★★★★',
        reviews: 24,
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=85',
        description: 'Ổ SSD NVMe giúp nâng cấp dung lượng lưu trữ và tăng tốc độ truy xuất dữ liệu.',
        specs: {
            'Thương hiệu': 'Kingston',
            'Dung lượng': '1TB',
            'Chuẩn': 'M.2 NVMe',
            'Tốc độ': 'Theo thông số nhà sản xuất',
            'Bảo hành': '36 tháng'
        }
    },
    {
        id: 'ugreen-hub-6in1',
        name: 'Hub USB-C Ugreen 6 trong 1',
        brand: 'Ugreen',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 790000,
        oldPrice: 890000,
        tag: 'Tiện ích',
        rating: '★★★★☆',
        reviews: 11,
        image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85',
        description: 'Hub mở rộng cổng kết nối cho laptop USB-C, hỗ trợ làm việc linh hoạt.',
        specs: {
            'Thương hiệu': 'Ugreen',
            'Cổng kết nối': 'USB-C, USB-A, HDMI',
            'Chất liệu': 'Hợp kim',
            'Tương thích': 'Laptop có USB-C',
            'Bảo hành': '12 tháng'
        }
    },
    {
        id: 'tp-link-archer-ax23',
        name: 'Router Wi-Fi TP-Link Archer AX23',
        brand: 'TP-Link',
        category: 'accessory',
        categoryName: 'Phụ kiện',
        price: 1390000,
        oldPrice: 1590000,
        tag: 'Wi-Fi 6',
        rating: '★★★★☆',
        reviews: 15,
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=85',
        description: 'Router Wi-Fi 6 cho kết nối mạng gia đình, học tập và làm việc trực tuyến.',
        specs: {
            'Thương hiệu': 'TP-Link',
            'Chuẩn Wi-Fi': 'Wi-Fi 6',
            'Băng tần': 'Dual-band',
            'Cổng': 'Gigabit Ethernet',
            'Bảo hành': '24 tháng'
        }
    }
];
const CART_KEY = 'techstore_cart_v2';
const ORDERS_KEY = 'techstore_orders_v2';
const COUPON_KEY = 'techstore_coupon_v2';

// Chuyển số tiền thành định dạng tiền Việt Nam.
function money(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(amount || 0);
}

// Mã hóa nội dung trước khi đưa dữ liệu vào HTML.
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => {
        const htmlEntities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return htmlEntities[character];
    });
}

function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch (error) {
        return fallback;
    }
}

function getCart() {
    return readJSON(CART_KEY, []);
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function cartCount() {
    return getCart().reduce((total, item) => total + item.qty, 0);
}

function updateCartCount() {
    document.querySelectorAll('[data-cart-count]').forEach(element => {
        element.textContent = cartCount();
    });
}

function showToast(message) {
    let toast = document.querySelector('.toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2300);
}

function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty = Math.min(99, existingItem.qty + quantity);
    } else {
        cart.push({
            id: productId,
            qty: Math.min(99, quantity)
        });
    }

    saveCart(cart);
    showToast(`Đã thêm “${product.name}” vào giỏ hàng.`);
}

function cartDetails() {
    return getCart()
        .map(item => ({
            ...PRODUCTS.find(product => product.id === item.id),
            qty: item.qty
        }))
        .filter(item => item.id);
}

function subtotal() {
    return cartDetails().reduce((total, item) => {
        return total + item.price * item.qty;
    }, 0);
}

function shippingFee(total = subtotal()) {
    if (total === 0 || total >= 500000) {
        return 0;
    }

    return 30000;
}

function discountAmount(total = subtotal()) {
    const coupon = localStorage.getItem(COUPON_KEY);

    if (coupon === 'WELCOME10') {
        return Math.min(Math.round(total * 0.1), 200000);
    }

    return 0;
}

function orderTotal() {
    const total = subtotal() + shippingFee() - discountAmount();
    return Math.max(0, total);
}

function clearCoupon() {
    localStorage.removeItem(COUPON_KEY);
}

// Tạo phần đầu trang và thanh điều hướng dùng chung cho các trang.
function siteHeader(activePage = '') {
    return `
        <div class="topbar">
            MIỄN PHÍ VẬN CHUYỂN CHO ĐƠN TỪ 500.000Đ · ĐỔI TRẢ TRONG 7 NGÀY
        </div>

        <header class="header">
            <div class="container header-inner">
                <a class="logo" href="index.html">
                    TECH<span>STORE</span>
                </a>

                <nav class="nav">
                    <a class="${activePage === 'home' ? 'active' : ''}" href="index.html">
                        Trang chủ
                    </a>
                    <a href="index.html#products">Sản phẩm</a>
                    <a href="index.html#promo">Khuyến mãi</a>
                    <a href="orders.html">Đơn hàng</a>
                </nav>

                <div class="header-actions">
                    <label class="search-box">
                        <span>⌕</span>
                        <input
                            id="globalSearch"
                            type="search"
                            placeholder="Tìm sản phẩm..."
                            aria-label="Tìm sản phẩm"
                        >
                    </label>

                    <a class="cart-link" href="cart.html">
                        🛒 Giỏ hàng
                        <span class="cart-count" data-cart-count>0</span>
                    </a>
                </div>
            </div>
        </header>
    `;
}

// Tạo phần chân trang dùng chung.
function siteFooter() {
    return `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div>
                        <h3>TECHSTORE</h3>
                        <p>
                            Cửa hàng công nghệ trực tuyến. Mang đến thiết bị
                            phục vụ học tập, công việc và giải trí.
                        </p>
                    </div>

                    <div>
                        <h3>Thông tin</h3>
                        <a href="index.html">Trang chủ</a>
                        <a href="index.html#products">Sản phẩm</a>
                        <a href="orders.html">Tra cứu đơn hàng demo</a>
                    </div>

                    <div>
                        <h3>Liên hệ</h3>
                        <p>Email: support@techstore.test</p>
                        <p>Điện thoại: 0123 456 789</p>
                        <p>Địa chỉ: Nha Trang, Khánh Hòa</p>
                    </div>
                </div>

                <div class="copyright">
                    © 2026 TECHSTORE · Website mô phỏng phục vụ học tập
                </div>
            </div>
        </footer>
    `;
}

function initShell(activePage) {
    const header = document.getElementById('site-header');
    const footer = document.getElementById('site-footer');

    if (header) {
        header.innerHTML = siteHeader(activePage);
    }

    if (footer) {
        footer.innerHTML = siteFooter();
    }

    updateCartCount();

    const searchInput = document.getElementById('globalSearch');

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            const searchText = encodeURIComponent(searchInput.value.trim());
            location.href = `index.html?search=${searchText}#products`;
        }
    });

    searchInput.addEventListener('search', () => {
        if (!searchInput.value) {
            location.href = 'index.html#products';
        }
    });
}

// Tạo thẻ sản phẩm trên trang chủ.
function productCard(product) {
    const productUrl = `product.html?id=${encodeURIComponent(product.id)}`;
    const tagHTML = product.tag
        ? `<span class="tag">${escapeHTML(product.tag)}</span>`
        : '';
    const oldPriceHTML = product.oldPrice
        ? `<span class="old-price">${money(product.oldPrice)}</span>`
        : '';

    return `
        <article class="product-card">
            <a href="${productUrl}">
                <div class="product-image">
                    ${tagHTML}
                    <img
                        src="${product.image}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x420/f1f5f9/475569?text=TECHSTORE'"
                    >
                </div>
            </a>

            <div class="product-info">
                <div class="product-meta">
                    <span class="product-brand">
                        ${escapeHTML(product.brand)}
                    </span>
                    <span class="product-category">
                        ${escapeHTML(product.categoryName)}
                    </span>
                </div>

                <h3>
                    <a href="${productUrl}">${escapeHTML(product.name)}</a>
                </h3>

                <div class="rating">
                    ${product.rating}
                    <span>(${product.reviews} đánh giá)</span>
                </div>

                <div class="price-row">
                    <span class="price">${money(product.price)}</span>
                    ${oldPriceHTML}
                </div>

                <div class="card-actions">
                    <a class="btn btn-outline" href="${productUrl}">
                        Chi tiết
                    </a>
                    <button class="btn btn-primary" data-add="${product.id}">
                        Thêm giỏ
                    </button>
                </div>
            </div>
        </article>
    `;
}

function initHome() {
    const productGrid = document.getElementById('productGrid');

    if (!productGrid) {
        return;
    }

    const searchParams = new URLSearchParams(location.search);

    let selectedCategory = searchParams.get('category') || 'all';
    let selectedBrand = searchParams.get('brand') || 'all';
    let searchText = (searchParams.get('search') || '').toLocaleLowerCase('vi');
    let sortOption = 'featured';

    const brandFilter = document.getElementById('brandFilter');
    const sortFilter = document.getElementById('sortProducts');
    const resultCount = document.getElementById('resultCount');
    const emptyState = document.getElementById('emptyState');

    // Lấy danh sách thương hiệu từ dữ liệu sản phẩm.
    const brands = [...new Set(PRODUCTS.map(product => product.brand))]
        .sort((a, b) => a.localeCompare(b, 'vi'));

    if (brandFilter) {
        brandFilter.innerHTML = `
            <option value="all">Tất cả thương hiệu</option>
            ${brands.map(brand => `
                <option value="${escapeHTML(brand)}">
                    ${escapeHTML(brand)}
                </option>
            `).join('')}
        `;

        brandFilter.value = brands.includes(selectedBrand)
            ? selectedBrand
            : 'all';
    }

    function renderProducts() {
        let filteredProducts = PRODUCTS.filter(product => {
            const matchesCategory = selectedCategory === 'all'
                || product.category === selectedCategory;
            const matchesBrand = selectedBrand === 'all'
                || product.brand === selectedBrand;

            const searchableText = `
                ${product.name}
                ${product.brand}
                ${product.categoryName}
                ${product.description}
            `.toLocaleLowerCase('vi');

            return matchesCategory
                && matchesBrand
                && searchableText.includes(searchText);
        });

        if (sortOption === 'price-asc') {
            filteredProducts.sort((a, b) => a.price - b.price);
        }

        if (sortOption === 'price-desc') {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        if (sortOption === 'name') {
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
        }

        productGrid.innerHTML = filteredProducts.map(productCard).join('');

        emptyState.style.display = filteredProducts.length ? 'none' : 'block';

        if (resultCount) {
            resultCount.textContent = `Hiển thị ${filteredProducts.length} / ${PRODUCTS.length} sản phẩm`;
        }
    }

    // Lọc sản phẩm theo danh mục.
    document.querySelectorAll('[data-filter]').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.filter === selectedCategory
        );

        button.addEventListener('click', () => {
            document.querySelectorAll('[data-filter]').forEach(item => {
                item.classList.remove('active');
            });

            button.classList.add('active');
            selectedCategory = button.dataset.filter;
            renderProducts();
        });
    });

    // Lọc theo thương hiệu và sắp xếp giá.
    if (brandFilter) {
        brandFilter.addEventListener('change', () => {
            selectedBrand = brandFilter.value;
            renderProducts();
        });
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', () => {
            sortOption = sortFilter.value;
            renderProducts();
        });
    }

    // Tìm kiếm sản phẩm theo tên, hãng hoặc mô tả.
    const searchInput = document.getElementById('globalSearch');

    if (searchInput) {
        searchInput.value = searchParams.get('search') || '';

        searchInput.addEventListener('input', () => {
            searchText = searchInput.value.toLocaleLowerCase('vi');
            renderProducts();
        });
    }

    // Xử lý nút thêm vào giỏ trên các thẻ sản phẩm.
    productGrid.addEventListener('click', event => {
        const addButton = event.target.closest('[data-add]');

        if (!addButton) {
            return;
        }

        addToCart(addButton.dataset.add);
    });

    renderProducts();
}

function initProduct() {
    const productDetail = document.getElementById('productDetail');

    if (!productDetail) {
        return;
    }

    const params = new URLSearchParams(location.search);
    const productId = params.get('id');
    const product = PRODUCTS.find(item => item.id === productId) || PRODUCTS[0];

    document.title = `${product.name} | TECHSTORE`;

    const oldPriceHTML = product.oldPrice
        ? `<span class="old-price">${money(product.oldPrice)}</span>`
        : '';

    const specificationsHTML = Object.entries(product.specs)
        .map(([name, value]) => `
            <li>
                <strong>${escapeHTML(name)}</strong>
                ${escapeHTML(value)}
            </li>
        `)
        .join('');

    productDetail.innerHTML = `
        <div class="detail-image">
            <img
                src="${product.image}"
                alt="${escapeHTML(product.name)}"
                onerror="this.src='https://placehold.co/600x420/f1f5f9/475569?text=TECHSTORE'"
            >
        </div>

        <div class="detail-info">
            <div class="product-meta">
                <span class="product-brand">${escapeHTML(product.brand)}</span>
                <span class="product-category">${escapeHTML(product.categoryName)}</span>
            </div>

            <h1>${escapeHTML(product.name)}</h1>

            <div class="rating">
                ${product.rating}
                <span>(${product.reviews} đánh giá)</span>
            </div>

            <div class="price-row">
                <span class="price">${money(product.price)}</span>
                ${oldPriceHTML}
            </div>

            <p class="detail-description">
                ${escapeHTML(product.description)}
            </p>

            <ul class="spec-list">
                ${specificationsHTML}
            </ul>

            <p><b>Số lượng:</b></p>

            <div class="detail-actions">
                <div class="quantity-control">
                    <button type="button" id="qtyMinus" aria-label="Giảm số lượng">−</button>
                    <input id="detailQty" value="1" inputmode="numeric" aria-label="Số lượng">
                    <button type="button" id="qtyPlus" aria-label="Tăng số lượng">+</button>
                </div>

                <button class="btn btn-primary" id="detailAdd">
                    🛒 Thêm vào giỏ
                </button>
            </div>

            <p class="muted-note">
                Sản phẩm demo phục vụ học tập. Đơn hàng không được gửi đến cửa hàng thật.
            </p>
        </div>
    `;

    const quantityInput = document.getElementById('detailQty');

    function clampQuantity() {
        const quantity = parseInt(quantityInput.value, 10) || 1;
        quantityInput.value = Math.max(1, Math.min(99, quantity));
    }

    document.getElementById('qtyMinus').addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value, 10) || 1;
        quantityInput.value = Math.max(1, quantity - 1);
    });

    document.getElementById('qtyPlus').addEventListener('click', () => {
        const quantity = parseInt(quantityInput.value, 10) || 1;
        quantityInput.value = Math.min(99, quantity + 1);
    });

    quantityInput.addEventListener('change', clampQuantity);

    document.getElementById('detailAdd').addEventListener('click', () => {
        clampQuantity();
        addToCart(product.id, parseInt(quantityInput.value, 10));
    });

    document.getElementById('buyNow').addEventListener('click', () => {
        clampQuantity();
        addToCart(product.id, parseInt(quantityInput.value, 10));
        location.href = 'cart.html';
    });
}

function renderSummary(targetId) {
    const summary = document.getElementById(targetId);

    if (!summary) {
        return;
    }

    const subTotal = subtotal();
    const shipping = shippingFee(subTotal);
    const discount = discountAmount(subTotal);
    const total = subTotal + shipping - discount;

    const discountHTML = discount > 0
        ? `
            <div class="summary-line">
                <span>Ưu đãi WELCOME10</span>
                <b style="color: #15803d">−${money(discount)}</b>
            </div>
        `
        : '';

    summary.innerHTML = `
        <div class="summary-card panel">
            <h2>Tóm tắt đơn hàng</h2>

            <div class="summary-line">
                <span>Tạm tính</span>
                <b>${money(subTotal)}</b>
            </div>

            <div class="summary-line">
                <span>Phí vận chuyển</span>
                <b>${shipping ? money(shipping) : 'Miễn phí'}</b>
            </div>

            ${discountHTML}

            <div class="summary-line total">
                <span>Tổng cộng</span>
                <strong>${money(total)}</strong>
            </div>

            <p class="muted-note">
                Miễn phí vận chuyển cho đơn từ 500.000đ.
                Mã WELCOME10 giảm 10%, tối đa 200.000đ.
            </p>
        </div>
    `;
}

function initCart() {
    const cartItems = document.getElementById('cartItems');

    if (!cartItems) {
        return;
    }

    function renderCart() {
        const items = cartDetails();

        if (items.length === 0) {
            cartItems.innerHTML = `
                <div class="panel empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <h2>Giỏ hàng đang trống</h2>
                    <p class="muted-note">Hãy chọn vài sản phẩm bạn yêu thích nhé.</p>
                    <a class="btn btn-primary" href="index.html#products">
                        Tiếp tục mua sắm
                    </a>
                </div>
            `;

            document.getElementById('cartSummary').innerHTML = '';
            return;
        }

        const cartHTML = items.map(product => `
            <div class="cart-item">
                <a class="cart-thumb" href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${escapeHTML(product.name)}">
                </a>

                <div>
                    <h3>
                        <a href="product.html?id=${product.id}">
                            ${escapeHTML(product.name)}
                        </a>
                    </h3>

                    <small>${escapeHTML(product.categoryName)}</small>

                    <div class="cart-item-tools">
                        <div class="quantity-control">
                            <button data-qty="${product.id}" data-change="-1">−</button>
                            <input value="${product.qty}" readonly aria-label="Số lượng">
                            <button data-qty="${product.id}" data-change="1">+</button>
                        </div>

                        <button class="text-button" data-remove="${product.id}">
                            Xóa
                        </button>
                    </div>
                </div>

                <div class="cart-item-side">
                    <div class="cart-item-price">
                        ${money(product.price * product.qty)}
                    </div>
                </div>
            </div>
        `).join('');

        cartItems.innerHTML = `<div class="panel">${cartHTML}</div>`;
        renderSummary('cartSummary');
    }

    cartItems.addEventListener('click', event => {
        const quantityButton = event.target.closest('[data-qty]');
        const removeButton = event.target.closest('[data-remove]');

        if (quantityButton) {
            const cart = getCart();
            const item = cart.find(product => product.id === quantityButton.dataset.qty);

            if (item) {
                item.qty += Number(quantityButton.dataset.change);
                item.qty = Math.max(1, Math.min(99, item.qty));
                saveCart(cart);
                renderCart();
            }
        }

        if (removeButton) {
            const updatedCart = getCart().filter(
                product => product.id !== removeButton.dataset.remove
            );

            saveCart(updatedCart);
            renderCart();
        }
    });

    document.getElementById('applyCoupon').addEventListener('click', () => {
        const couponInput = document.getElementById('couponCode');
        const couponCode = couponInput.value.trim().toUpperCase();

        if (couponCode === 'WELCOME10') {
            localStorage.setItem(COUPON_KEY, 'WELCOME10');
            showToast('Áp dụng mã WELCOME10 thành công.');
        } else {
            clearCoupon();
            showToast('Mã giảm giá không hợp lệ.');
        }

        renderSummary('cartSummary');
    });

    renderCart();
}

function initCheckout() {
    const checkoutForm = document.getElementById('checkoutForm');

    if (!checkoutForm) {
        return;
    }

    const items = cartDetails();

    if (items.length === 0) {
        document.getElementById('checkoutContent').innerHTML = `
            <div class="panel empty-cart">
                <h2>Chưa có sản phẩm để thanh toán</h2>
                <a class="btn btn-primary" href="index.html#products">
                    Quay lại mua sắm
                </a>
            </div>
        `;
        return;
    }

    const checkoutItems = document.getElementById('checkoutItems');

    checkoutItems.innerHTML = items.map(product => `
        <div class="summary-line">
            <span>${escapeHTML(product.name)} × ${product.qty}</span>
            <b>${money(product.price * product.qty)}</b>
        </div>
    `).join('');

    renderSummary('checkoutSummary');

    checkoutForm.addEventListener('submit', event => {
        event.preventDefault();

        if (!checkoutForm.reportValidity()) {
            return;
        }

        const formData = Object.fromEntries(
            new FormData(checkoutForm).entries()
        );

        const order = {
            id: `TS${Date.now().toString().slice(-8)}`,
            createdAt: new Date().toISOString(),
            customer: {
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                address: formData.address,
                note: formData.note || ''
            },
            payment: formData.payment,
            items: items,
            subtotal: subtotal(),
            shipping: shippingFee(),
            discount: discountAmount(),
            total: orderTotal(),
            status: 'Đã tiếp nhận (demo)'
        };

        const orders = readJSON(ORDERS_KEY, []);
        orders.unshift(order);

        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        saveCart([]);
        clearCoupon();

        location.href = `order-success.html?id=${encodeURIComponent(order.id)}`;
    });
}

function initSuccess() {
    const successContent = document.getElementById('successContent');

    if (!successContent) {
        return;
    }

    const params = new URLSearchParams(location.search);
    const orderId = params.get('id');
    const orders = readJSON(ORDERS_KEY, []);
    const order = orders.find(item => item.id === orderId);

    if (!order) {
        successContent.innerHTML = `
            <div class="panel success-box">
                <h1>Không tìm thấy đơn hàng</h1>
                <a class="btn btn-primary" href="index.html">
                    Về trang chủ
                </a>
            </div>
        `;
        return;
    }

    const paymentText = order.payment === 'cod'
        ? 'Thanh toán khi nhận hàng'
        : 'Chuyển khoản (mô phỏng)';

    successContent.innerHTML = `
        <div class="panel success-box">
            <div class="success-icon">✓</div>
            <h1>Đặt hàng thành công!</h1>

            <p>
                Cảm ơn ${escapeHTML(order.customer.name)} đã mua sắm tại TECHSTORE.
                Đây là đơn hàng mô phỏng được lưu trên trình duyệt,
                chưa gửi đến hệ thống bán hàng thật.
            </p>

            <div class="order-meta">
                <div>
                    <span>Mã đơn hàng</span>
                    <b>${escapeHTML(order.id)}</b>
                </div>
                <div>
                    <span>Ngày đặt</span>
                    <b>${new Date(order.createdAt).toLocaleString('vi-VN')}</b>
                </div>
                <div>
                    <span>Người nhận</span>
                    <b>${escapeHTML(order.customer.name)}</b>
                </div>
                <div>
                    <span>Địa chỉ</span>
                    <b>${escapeHTML(order.customer.address)}</b>
                </div>
                <div>
                    <span>Thanh toán</span>
                    <b>${paymentText}</b>
                </div>
                <div>
                    <span>Tổng thanh toán</span>
                    <b style="color: #e11d48">${money(order.total)}</b>
                </div>
            </div>

            <div class="success-actions">
                <a class="btn btn-primary" href="orders.html">Xem đơn hàng</a>
                <a class="btn btn-outline" href="index.html">Tiếp tục mua sắm</a>
            </div>
        </div>
    `;
}

function initOrders() {
    const ordersList = document.getElementById('ordersList');

    if (!ordersList) {
        return;
    }

    const orders = readJSON(ORDERS_KEY, []);

    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="panel empty-cart">
                <h2>Bạn chưa có đơn hàng nào</h2>
                <p class="muted-note">
                    Các đơn demo được tạo sau khi hoàn tất bước thanh toán.
                </p>
                <a class="btn btn-primary" href="index.html#products">
                    Mua sắm ngay
                </a>
            </div>
        `;
        return;
    }

    ordersList.innerHTML = `
        <div class="panel">
            ${orders.map(order => `
                <div class="history-item">
                    <div>
                        <b>${escapeHTML(order.id)}</b>
                        <div class="muted-note">
                            ${new Date(order.createdAt).toLocaleString('vi-VN')}
                            · ${order.items.length} loại sản phẩm
                        </div>
                    </div>

                    <div class="order-history-total">
                        <b>${money(order.total)}</b>
                        <div>
                            <span class="status-pill">
                                ${escapeHTML(order.status)}
                            </span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Chạy các hàm khởi tạo theo trang đang được mở.
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = document.body.dataset.page || '';

    initShell(currentPage);

    if (currentPage === 'home') {
        initHome();
    }

    if (currentPage === 'product') {
        initProduct();
    }

    if (currentPage === 'cart') {
        initCart();
    }

    if (currentPage === 'checkout') {
        initCheckout();
    }

    if (currentPage === 'success') {
        initSuccess();
    }

    if (currentPage === 'orders') {
        initOrders();
    }
});
