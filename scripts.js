/* =======================
   GLOBAL STATE
======================= */
let menuData = [];

/* =======================
   1. GET MENU
======================= */
async function getMenu() {
  try {
    const response = await fetch(
      "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json"
    );

    const data = await response.json();
    menuData = data;
    renderMenu(menuData);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
}

/* =======================
   RENDER MENU
======================= */
function renderMenu(items) {
  const menuGrid = document.querySelector(".menu-grid");
  menuGrid.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "food-card";

    const img = document.createElement("img");
    img.src = item.imgSrc;
    img.alt = item.name;

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = `$${item.price}`;

    card.append(img, name, price);
    menuGrid.appendChild(card);
  });
}

/* =======================
   2. TAKE ORDER
======================= */
function TakeOrder() {
  return new Promise((resolve, reject) => {
    if (menuData.length === 0) {
      reject("Menu not loaded");
      return;
    }

    setTimeout(() => {
      const shuffled = [...menuData].sort(() => 0.5 - Math.random());
      const selectedItems = shuffled.slice(0, 3);

      resolve({
        items: selectedItems
      });
    }, 2500);
  });
}

/* =======================
   3. ORDER PREP
======================= */
function orderPrep() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        order_status: true,
        paid: false
      });
    }, 1500);
  });
}

/* =======================
   4. PAY ORDER
======================= */
function payOrder() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        order_status: true,
        paid: true
      });
    }, 1000);
  });
}

/* =======================
   5. THANK YOU
======================= */
function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

/* =======================
   EVENT HANDLER
======================= */
document.getElementById("place-order-btn").addEventListener("click", () => {
  TakeOrder()
    .then(order => {
      console.log("Order received:", order);
      return orderPrep();
    })
    .then(status => {
      console.log("Order status:", status);
      return payOrder();
    })
    .then(payment => {
      console.log("Payment status:", payment);
      if (payment.paid) {
        thankyouFnc();
      }
    })
    .catch(error => {
      console.error(error);
    });
});

/* =======================
   INIT
======================= */
getMenu();
