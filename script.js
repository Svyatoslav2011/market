let productsContainer = document.querySelector(".products");


let productCounter = localStorage.getItem("productCounter");

if (productCounter) {
    productCounter = parseInt(productCounter);
} else{
    productCounter = 0;
    localStorage.setItem("productCounter", productCounter);
}; // 9 шаг

const productDataOne = {
    image: "2.webp",
    rating: "4.94",
    calories: "500",
    name: "Стейк из грудки индейки охлаждённый Зелёная Линия, 500г",
    price: "450"
};

const productDataTwo = {
    image: "1.webp",
    rating: "4.84",
    calories: "110",
    name: "Томаты черри на ветке, 250г",
    price: "120"
};
const productStringOne = JSON.stringify(productDataOne);
localStorage.setItem("card1", productStringOne);

const productStringTwo = JSON.stringify(productDataTwo);
localStorage.setItem("card2", productStringTwo);   

const savedCardString = localStorage.getItem("card"); 

let cardData = null;

if (savedCardString) {
    cardData = JSON.parse(savedCardString);

    console.log("Данные товара из localStorage:", cardData);
} else{
    console.log("Данных о товаре пока нет.");
}

function createProduct(product) {
    let counter = parseInt(localStorage.getItem("counter")) || 0;

    counter++;

    const key = "card" + counter;

    localStorage.setItem(key, JSON.stringify(product));
    localStorage.setItem("counter", counter);

    console.log(`Товар добавлен под ключом: ${key}. Текущий счётчик: ${counter}`);
}

function appendProducts() {
    productCounter.innerHTML = "";

    const keys = Object.keys(localStorage);

    keys.sort();

    keys.reverse();

    keys.forEach(key => {
        if (key.startsWith("card")) {
            const productString = localStorage.getItem(key);
            const product = JSON.parse(productString);

            const card = document.createElement("div");
            card.className = "products__card";

            const imageBlock = document.createElement("div");
            imageBlock.className = "card__image-block";
            const image = document.createElement("img");
            image.className = "card__image";
            image.src = product.image;
            imageBlock.appendChild(image);
            card.appendChild(imageBlock);

            const descriptionBlock = document.createElement("div");
            descriptionBlock.className = "card__description";

            const metaBlock = document.createElement("div");
            metaBlock.className = "card__meta";

            const ratingBlock = document.createElement("div");
            ratingBlock.className = "card__rating";
            ratingBlock.textContent = product.rating;

            const valueBlock = document.createElement("div");
            valueBlock.className = "card__value";
            valueBlock.textContent = product.calories + "ккал";

            metaBlock.appendChild(ratingBlock);
            metaBlock.appendChild(valueBlock);
            descriptionBlock.appendChild(metaBlock);

            const nameBlock = document.createElement("div");
            nameBlock.className = "card__name";
            nameBlock.textContent = product.name;
            descriptionBlock.appendChild(nameBlock);

            const costBlock = document.createElement("div");
            costBlock.className = "card__cost";
            costBlock.textContent = product.price;
            descriptionBlock.appendChild(costBlock);

            card.appendChild(descriptionBlock);

            productsContainer.appendChild(card);

        }
    });
}


createProduct(productDataOne);
createProduct(productDataTwo);

appendProducts();

localStorage.clear();