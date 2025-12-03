const first_name = document.getElementById("first_name");
const last_name = document.getElementById("last_name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const register_btn = document.getElementById("register_btn");

register_btn.addEventListener("click", async (e) => {
  e.preventDefault();
  if (first_name.value == "" || last_name.value == "" || email.value == "" || phone.value == "" || password.value == "") {
    alert("All fields required");
    return;
  }
  let register_obj = {
    f_name: first_name.value,
    l_name: last_name.value,
    email: email.value,
    phone: phone.value,
    password: password.value,
  };
  try {
    const resp = await fetch("http://localhost:5002/vendors", {
      method: "POST",
      body: JSON.stringify(register_obj),
    });
    const data = await resp.json();
    alert("Vendor Registered successfully");
    window.location.href = "./vendor_login.html";
  } catch (err) {
    alert("An error occurred");
    console.log(err);
  }
});
