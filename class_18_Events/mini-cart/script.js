const allProducts = document.querySelectorAll('.product');
const selector = document.querySelector('.product-selector');
const searchInput = document.querySelector('#search-input');
const emptyMsg = document.querySelector('#empty-msg');

function filterProducts() {
    const selectedCategory = selector.value;
    const searchText = searchInput.value.trim().toLowerCase();
    let anyVisible = false;

    allProducts.forEach((productSection) => {
        const matchesCategory = selectedCategory === 'all' || productSection.id === selectedCategory;

        if (!matchesCategory) {
            productSection.style.display = 'none';
            return;
        }

        const items = productSection.querySelectorAll('p');
        let hasVisibleItem = false;

        items.forEach((item) => {
            const matchesSearch = item.textContent.toLowerCase().includes(searchText);
            item.style.display = matchesSearch ? 'block' : 'none';
            if (matchesSearch) {
                hasVisibleItem = true;
            }
        });

        productSection.style.display = hasVisibleItem ? 'flex' : 'none';
        if (hasVisibleItem) {
            anyVisible = true;
        }
    });

    emptyMsg.style.display = anyVisible ? 'none' : 'block';
}

selector.addEventListener('change', filterProducts);
searchInput.addEventListener('input', filterProducts);
