const BASE_FAKESTORE_URL = "https://fakestoreapi.com";

// Get product id from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const productDetail = document.getElementById("productDetail");

// Fetch one product
fetch(`${BASE_FAKESTORE_URL}/products/${id}`)
    .then(response => response.json())
    .then(product => {

        productDetail.innerHTML = `
        <div class="bg-gray-100 min-h-screen">
            <div class="container mx-auto px-4 py-8">

                <div class="grid md:grid-cols-2 gap-10">

                    <!-- Product Image -->
                    <div>
                        <img
                            id="mainImage"
                            src="${product.image}"
                            alt="${product.title}"
                            class="w-full h-[500px] object-contain bg-white rounded-lg shadow p-6">

                        <div class="flex justify-center mt-4">
                            <img
                                src="${product.image}"
                                onclick="changeImage(this.src)"
                                class="w-24 h-24 object-contain border rounded cursor-pointer hover:border-blue-500">
                        </div>
                    </div>

                    <!-- Product Details -->
                    <div>

                        <h1 class="text-4xl font-bold mb-4">
                            ${product.title}
                        </h1>

                        <p class="text-gray-500 mb-4">
                            Category :
                            <span class="font-semibold">
                                ${product.category}
                            </span>
                        </p>

                        <div class="mb-4">
                            <span class="text-4xl font-bold text-red-500">
                                $${product.price}
                            </span>
                        </div>

                        <div class="flex items-center gap-2 mb-6">
                            <span class="text-yellow-500 text-xl">
                                ⭐
                            </span>

                            <span class="font-semibold">
                                ${product.rating.rate}
                            </span>

                            <span class="text-gray-500">
                                (${product.rating.count} Reviews)
                            </span>
                        </div>

                        <h3 class="text-xl font-semibold mb-2">
                            Description
                        </h3>

                        <p class="text-gray-700 leading-7 mb-8">
                            ${product.description}
                        </p>

                        <div class="flex items-center gap-4">

                            <input
                                type="number"
                                value="1"
                                min="1"
                                class="border rounded w-20 text-center py-2">

                            <button
                                class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded">
                                Add to Cart
                            </button>

                            <button
                                class="bg-gray-200 hover:bg-gray-300 px-8 py-3 rounded">
                                Wishlist
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </div>
        `;
    })
    .catch(error => {
        console.error(error);

        productDetail.innerHTML = `
            <div class="text-center text-red-500 text-2xl mt-20">
                Product not found!
            </div>
        `;
    });

// Change Image
function changeImage(src) {
    document.getElementById("mainImage").src = src;
}