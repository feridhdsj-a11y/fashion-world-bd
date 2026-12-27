import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBl_39LNS85iem54QBhNgnyIWERSpqhVtw",
  authDomain: "fashion-world-bd-2941c.firebaseapp.com",
  projectId: "fashion-world-bd-2941c",
  storageBucket: "fashion-world-bd-2941c.firebasestorage.app",
  messagingSenderId: "487540204149",
  appId: "1:487540204149:web:7ab1f9917204ddec804e3c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function loadProducts() {
  const container = document.querySelector(".products");

  try {
    const snapshot = await getDocs(collection(db, "products"));

    snapshot.forEach((doc) => {
      const product = doc.data();

      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = product.imageUrl || "https://placehold.co/600x600/png";
      img.alt = product.name || "Fashion Product";

      const name = document.createElement("h3");
      name.textContent = product.name || "Product";

      const price = document.createElement("p");
      price.className = "price";
      price.textContent = "৳" + product.price;

      const button = document.createElement("button");
      button.className = "btn";
      button.textContent = "Add to Cart";

      button.onclick = () => {
        window.addCart(product.name, Number(product.price));
      };

      card.append(img, name, price, button);
      container.appendChild(card);
    });

    console.log("Firebase products loaded successfully!");

  } catch (error) {
    console.error("Product loading error:", error);
  }
}

loadProducts();
