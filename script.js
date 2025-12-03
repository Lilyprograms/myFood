async function getFoods() {
  try {
    const food_container = document.getElementById("food_container");
    const resp = await fetch("http://localhost:5002/foods");
    const data = await resp.json();
    let content = "";
    data.forEach((food) => {
      content += `
            <a href="./single_food.html?food_id=${food.id}" class="p-2 rounded-sm shadow-sm">
                <img src="${food.image}" alt="Food" class="w-full h-80 object-cover" />
                <h3 class="my-2 font-medium text-2xl">${food.name}</h3>
                <h5 class="text-gray-600 mb-2">₦${food.price}</h5>
                <button class="text-sm text-[orangered] border border-[orangered] py-1 px-3 rounded-sm cursor-pointer hover:bg-[orangered] hover:text-white">
                    View more
                </button>
            </a>
        `;
    });
    food_container.innerHTML = content;
  } catch (err) {
    console.log(err);
  }
}

getFoods();
