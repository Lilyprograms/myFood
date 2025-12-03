async function getSingleFood() {
  const url = window.location.search;
  const id = new URLSearchParams(url).get("food_id");

  try {
    const single_food_container = document.getElementById("single_food_container");
    const resp = await fetch(`http://localhost:5002/foods/${id}`);
    const data = await resp.json();
    let content = `
        <div class="grid lg:grid-cols-2 grid-cols-1 gap-3">
            <img src="${data.image}" alt="Food" class="w-full" />
            <div class="self-center">
            <h2 class="text-5xl font-medium mb-4">${data.name}</h2>
            <p class="leading-7 text-lg text-gray-600 mb-3">${data.descp}</p>
            <h4 class="font-bold text-xl mb-3">₦${data.price}</h4>
            <div class="flex gap-3 mb-3">
                <p>Qty:</p>
                <select id="order_qty" class="border border-gray-300 px-2 outline-none">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="custom">Custom</option>
                </select>
                <input type="text" class="border border-gray-300 px-2 outline-none hidden" placeholder="Add custom order" id="custom_order_input"/>
            </div>
            <button class="bg-[orangered] text-white py-1 px-3 rounded-sm cursor-pointer" id="add_to_order_btn">Order</button>
            </div>
      </div>
    `;
    single_food_container.innerHTML = content;
    let order_btn = document.getElementById("add_to_order_btn");
    order_btn.addEventListener("click", () => {
      orderFood(data);
    });
    customOrder();
  } catch (err) {
    console.log(err);
  }
}

getSingleFood();

function orderFood(food) {
  let arr = [];
  let order_data = localStorage.getItem("myFoodOrders");
  let order_qty = document.getElementById("order_qty");
  let custom_order_input = document.getElementById("custom_order_input");
  if (order_data) {
    arr = JSON.parse(order_data);
  }
  let find_order = arr.find((order) => order.id == food.id);
  if (find_order) {
    alert("Food already exists in orders");
    return;
  } else {
    if (order_qty.value == "custom") {
      if (custom_order_input.value == null || custom_order_input.value == "") {
        alert("Quantity Required");
        return;
      }
    }
    food.qty = Number(custom_order_input.value) || Number(order_qty.value);
    food.total_price = food.price * food.qty;
    arr.push(food);
    localStorage.setItem("myFoodOrders", JSON.stringify(arr));
    alert("Food added to orders successfully");
  }
}

function customOrder() {
  let custom_order_input = document.getElementById("custom_order_input");
  let order_qty = document.getElementById("order_qty");

  order_qty.addEventListener("change", () => {
    if (order_qty.value == "custom") {
      custom_order_input.classList.remove("hidden");
    } else {
      custom_order_input.classList.add("hidden");
    }
  });
}
