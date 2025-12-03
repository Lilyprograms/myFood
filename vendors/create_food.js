const food_name = document.getElementById("name");
const image = document.getElementById("image");
const price = document.getElementById("price");
const description = document.getElementById("descp");
const create_food_btn = document.getElementById("create_food_btn");
const vendor_info = localStorage.getItem("myFood_vendor");

create_food_btn.addEventListener("click", async (e) => {
  e.preventDefault();
  if (food_name.value == "" || price.value == "" || image.value == "" || description.value == "") {
    alert("All fields required");
    return;
  }
  if (!vendor_info) {
    alert("Vendor must be logged in");
    return;
  }
  let vendor_detail = JSON.parse(vendor_info);
  let food_obj = {
    name: food_name.value,
    price: Number(price.value),
    image: image.value,
    descp: description.value,
    vendor_id: vendor_detail.vendor_id,
  };
  try {
    const resp = await fetch("http://localhost:5002/foods", {
      method: "POST",
      body: JSON.stringify(food_obj),
    });
    const data = await resp.json();
    alert("Food created successfully");
    console.log(data);
  } catch (err) {
    alert("An error occurred");
    console.log(err);
  }
});
