document.addEventListener('DOMContentLoaded', () => {
    // --- Data Models ---
    
    const categories = [
        { id: 1, name: 'لبنیات', icon: 'coffee', color: 'bg-yellow-100 text-yellow-600' },
        { id: 2, name: 'میوه و سبزی', icon: 'sun', color: 'bg-red-100 text-red-600' },
        { id: 3, name: 'نوشیدنی', icon: 'droplet', color: 'bg-blue-100 text-blue-600' },
        { id: 4, name: 'پروتئین', icon: 'heart', color: 'bg-pink-100 text-pink-600' },
        { id: 5, name: 'نان و غلات', icon: 'wind', color: 'bg-amber-100 text-amber-600' },
        { id: 6, name: 'تنقلات', icon: 'gift', color: 'bg-purple-100 text-purple-600' },
        { id: 7, name: 'بهداشتی', icon: 'shield', color: 'bg-teal-100 text-teal-600' },
        { id: 8, name: 'یخچال و فریزر', icon: 'cpu', color: 'bg-gray-100 text-gray-600' },
        { id: 9, name: 'حبوبات', icon: 'grid', color: 'bg-orange-100 text-orange-600' },
        { id: 10, name: 'ادویه جات', icon: 'activity', color: 'bg-green-100 text-green-600' },
    ];

    // Using static.photos with specific seeds for consistency
    const products = [
        { id: 1, name: 'عسل طبیعی کوهستان', price: 185000, oldPrice: 220000, discount: 16, image: 'http://static.photos/food/320x240/11' },
        { id: 2, name: 'نوشابه قوطی پک ۶عددی', price: 65000, oldPrice: 85000, discount: 25, image: 'http://static.photos/food/320x240/12' },
        { id: 3, name: 'تن ماهی روغنی', price: 42000, oldPrice: 55000, discount: 23, image: 'http://static.photos/food/320x240/13' },
        { id: 4, name: 'شیر کم چرب پاکتی', price: 28000, oldPrice: 32000, discount: 12, image: 'http://static.photos/food/320x240/14' },
        { id: 5, name: 'ماست یونانی میوه‌ای', price: 35000, oldPrice: 45000, discount: 22, image: 'http://static.photos/food/320x240/21' },
        { id: 6, name: 'آب پرتقال تازه', price: 55000, oldPrice: 70000, discount: 21, image: 'http://static.photos/food/320x240/33' },
        { id: 7, name: 'ماکارونی ایتالیایی', price: 32000, oldPrice: 40000, discount: 20, image: 'http://static.photos/food/320x240/44' },
        { id: 8, name: 'برنج ایرانی هاشمی', price: 450000, oldPrice: 500000, discount: 10, image: 'http://static.photos/food/320x240/55' },
        { id: 9, name: 'چیپس سیب‌زمینی', price: 28000, oldPrice: 35000, discount: 20, image: 'http://static.photos/food/320x240/66' },
        { id: 10, name: 'قهوه فوری نسکافه', price: 95000, oldPrice: 120000, discount: 20, image: 'http://static.photos/food/320x240/77' },
    ];

    // --- Render Functions ---

    const renderCategories = () => {
        const container = document.getElementById('category-scroll');
        container.innerHTML = categories.map(cat => `
            <a href="#" class="category-item flex flex-col items-center gap-3 min-w-[80px] md:min-w-[100px] snap-center group cursor-pointer">
                <div class="category-icon-wrapper w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition duration-300 p-4">
                    <i data-feather="${cat.icon}" class="w-8 h-8 md:w-10 md:h-10 ${cat.color.split(' ')[1]}"></i>
                </div>
                <span class="text-white text-sm font-medium group-hover:text-green-100 transition">${cat.name}</span>
            </a>
        `).join('');
        feather.replace();
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
    };

    const renderProducts = () => {
        const container = document.getElementById('products-grid');
        container.innerHTML = products.map(product => `
            <div class="product-card bg-white rounded-2xl p-3 relative flex flex-col h-full">
                <!-- Discount Badge -->
                <div class="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm z-10">
                    ${product.discount}٪
                </div>

                <!-- Image Container -->
                <div class="relative w-full aspect-square mb-4 overflow-hidden rounded-xl bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-110 transition duration-500">
                </div>

                <!-- Product Info -->
                <div class="flex-grow flex flex-col justify-between">
                    <div class="mb-4">
                        <h3 class="text-sm font-bold text-gray-800 leading-6 h-10 line-clamp-2 mb-2">${product.name}</h3>
                        <div class="flex items-center gap-2">
                            <span class="text-gray-400 text-xs line-through decoration-red-400">${new Intl.NumberFormat('fa-IR').format(product.oldPrice)}</span>
                        </div>
                        <div class="text-secondary font-black text-lg">
                            ${formatPrice(product.price)}
                        </div>
                    </div>

                    <!-- Add to Cart Button -->
                    <button class="add-btn-pulse w-full bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-xl py-3 flex items-center justify-center gap-2 transition font-bold">
                        <i data-feather="plus" class="w-5 h-5"></i>
                        افزودن
                    </button>
                </div>
            </div>
        `).join('');
        feather.replace();
    };

    // --- Horizontal Drag to Scroll Logic ---
    const slider = document.getElementById('category-scroll');
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });
    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // scroll-fast
        slider.scrollLeft = scrollLeft - walk; // Adjusted for RTL
    });

    // Initialize
    renderCategories();
    renderProducts();
});