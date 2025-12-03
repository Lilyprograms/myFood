const email_input = document.getElementById("email");
const password_input = document.getElementById("password");
const login_btn = document.getElementById("login_btn");

login_btn.addEventListener("click", async (e) => {
  e.preventDefault();
  if (email.value == "" || password.value == "") {
    alert("All fields required");
    return;
  }
  try {
    const resp = await fetch("http://localhost:5002/vendors");
    const data = await resp.json();
    const vendor = data.find((user) => user.email == email_input.value && user.password == password_input.value);
    if (vendor == undefined) {
      alert("Invalid email or password");
    } else {
      let vendor_detail = {
        vendor_id: vendor.id,
        email: vendor.email,
      };
      alert("Login successful");
      let string_vendor = JSON.stringify(vendor_detail);
      localStorage.setItem("myFood_vendor", string_vendor);
      window.location.href = "./dashboard.html";
    }
  } catch (err) {
    alert("An error occurred");
    console.log(err);
  }
});
