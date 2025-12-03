async function getAllFood() {
  try {
    const food_container = document.getElementById("vendor_food_container");
    const resp = await fetch("http://localhost:5002/foods");
    const data = await resp.json();
    let content = "";
    data.forEach((food) => {
      content += `
            <tr>
                <td class="border border-gray-200 p-2">${food.name}</td>
                <td class="border border-gray-200 p-2">₦${food.price}</td>
                <td class="border border-gray-200 p-2">
                    <img src="${food.image}" alt="Food" class="size-15 object-cover"/>
                </td>
                <td class="border border-gray-200 p-2"><button id="${food.id}" class="delete_btn bg-red-500 text-white px-2 py-1 text-sm cursor-pointer">Delete</button></td>
            </tr>
        `;
    });
    food_container.innerHTML = content;
    // Deletes Each Food
    const delete_btns = document.querySelectorAll(".delete_btn");
    delete_btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteFood(btn.id);
      });
    });
  } catch (err) {
    console.log(err);
  }
}

getAllFood();

async function deleteFood(food_id) {
  try {
    const resp = await fetch(`http://localhost:5002/foods/${food_id}`, { method: "DELETE" });
    const data = await resp.json();
    alert("Food deleted successfully");
  } catch (err) {
    alert("An error occurred");
    console.log(err);
  }
}
