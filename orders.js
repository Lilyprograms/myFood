const my_order_btn = document.getElementById("my_order_btn");
const my_order_container = document.getElementById("my_order_container");
const remove_order_container_btn = document.getElementById("remove_order_container_btn");

my_order_btn.addEventListener("click", () => {
  my_order_container.classList.remove("hidden");
});
remove_order_container_btn.addEventListener("click", () => {
  my_order_container.classList.add("hidden");
});

function displayOrders() {
  let order_content_container = document.getElementById("order_content_container");
  let my_orders = localStorage.getItem("myFoodOrders");

  if (my_orders) {
    let parse_orders = JSON.parse(my_orders);
    let content = "";
    parse_orders.forEach((order) => {
      content += `
          <div class="flex gap-2 border-b border-gray-300 py-2">
            <img src="${order.image}" alt="Food" class="size-38 object-cover rounded-lg" />
            <div class="details_section">
              <div>
                <h3 class="font-medium text-lg">${order.name}</h3>
                <p>₦${order.price}</p>
              </div>
              <div class="flex gap-4 items-center my-2">
                <button class="text-2xl px-2 bg-gray-300 cursor-pointer decrease_order_btn" id="${order.id}">-</button>
                <span>${order.qty}</span>
                <button class="text-2xl px-2 bg-gray-300 cursor-pointer increase_order_btn" id="${order.id}">+</button>
              </div>
              <p>Total Price: <span>₦${order.total_price}</span></p>
              <button class="remove_order_btn bg-red-500 text-sm text-white cursor-pointer px-2" id="${order.id}">Remove</button>
            </div>
          </div>
      `;
    });
    order_content_container.innerHTML = content;

    let remove_order_btn = document.querySelectorAll(".remove_order_btn");
    let increase_order_btn = document.querySelectorAll(".increase_order_btn");
    let decrease_order_btn = document.querySelectorAll(".decrease_order_btn");
    // Removing An order
    remove_order_btn.forEach((btn) => {
      btn.addEventListener("click", () => {
        remove_order(btn.id);
      });
    });
    // Increasing item qty
    increase_order_btn.forEach((btn) => {
      btn.addEventListener("click", () => {
        increaseOrderQty(btn.id);
      });
    });
    // Decreasing item qty
    decrease_order_btn.forEach((btn) => {
      btn.addEventListener("click", () => {
        decreaseOrderQty(btn.id);
      });
    });
    // Get Subtotal
    getSubTotal();
  }
}

displayOrders();

function remove_order(id) {
  let my_orders = localStorage.getItem("myFoodOrders");
  let orders = JSON.parse(my_orders);
  let remove_food = orders.filter((item) => item.id != id);
  localStorage.setItem("myFoodOrders", JSON.stringify(remove_food));
  alert("Item removed");
  displayOrders();
  getSubTotal();
}

function increaseOrderQty(id) {
  let my_orders = localStorage.getItem("myFoodOrders");
  let orders = JSON.parse(my_orders);
  let increase_item = orders.filter((item) => {
    if (item.id == id) {
      let initial_qty = item.qty;
      let new_qty = (initial_qty += 1);
      item.qty = new_qty;
      item.total_price = item.price * item.qty;
    }
    return item;
  });
  localStorage.setItem("myFoodOrders", JSON.stringify(increase_item));
  displayOrders();
  getSubTotal();
}

function decreaseOrderQty(id) {
  let my_orders = localStorage.getItem("myFoodOrders");
  let orders = JSON.parse(my_orders);
  let increase_item = orders.filter((item) => {
    if (item.id == id) {
      if (item.qty <= 1) {
        item.qty = 1;
      } else {
        let initial_qty = item.qty;
        let new_qty = (initial_qty -= 1);
        item.qty = new_qty;
        item.total_price = item.price * item.qty;
      }
    }
    return item;
  });
  localStorage.setItem("myFoodOrders", JSON.stringify(increase_item));
  displayOrders();
  getSubTotal();
}

function getSubTotal() {
  let order_subtotal = document.getElementById("order_subtotal");
  let order_items = localStorage.getItem("myFoodOrders");
  let orders = JSON.parse(order_items);
  let get_all_totals = orders.map((item) => item.total_price);
  let add_totals = get_all_totals.reduce((x, y) => {
    return x + y;
  }, 0);
  order_subtotal.innerHTML = `₦${add_totals}`;
}
