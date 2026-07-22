const BASE_FAKESTORE_URL = "https://fakestoreapi.com";

const fetchingData = new Promise((resolve, reject) => {
    fetch(`${BASE_FAKESTORE_URL}/products`)
        .then(response => response.json())
        .then(resolve)
        .catch(reject);
});

const allProducts = document.getElementById("allProducts");

fetchingData.then(products => {

    products.forEach(({ id, image, title, price, category, rating }) => {

        const cardProduct = `
        <a href="./detail.html?id=${id}" class="block">
            <div class="group relative bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                <div class="relative overflow-hidden h-80">
                    <img src="${image}" 
                         alt="Smart Watch" 
                         class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div class="absolute top-4 right-4">
                        <button class="bg-white/90 text-gray-800 p-2 rounded-full shadow-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:text-white">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 p-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <button class="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-300 flex items-center justify-center gap-2">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                    <span class="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse-slow">NEW</span>
                </div>
                <div class="p-5">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-bold text-gray-800">${category}</h3>
                            <p class="text-gray-500 text-sm">${title}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-lg font-bold text-indigo-600">$${price}</p>
                            <p class="text-xs text-gray-400 line-through">$249.99</p>
                        </div>
                    </div>
                    <div class="mt-3 flex items-center">
                        <div class="flex text-yellow-400">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <span class="text-gray-500 text-xs ml-2">(142 reviews)</span>
                    </div>
                </div>
            </div>
        </a>
        `;

        allProducts.innerHTML += cardProduct;
    });

}).catch(error => {
    console.error(error);
});