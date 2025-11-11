const form = document.getElementById("orderForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent page reload
  const order = {
    name: document.getElementById("name").value,
    cakeType: document.getElementById("cakeType").value,
    flavor: document.getElementById("flavor").value,
    toppings: document.getElementById("toppings").value,
    occasion: document.getElementById("occasion").value,
    quantity: Number(document.getElementById("quantity").value)
  };

  try {
    const response = await fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    const data = await response.json();
    alert("Order placed successfully! 🎉\nOrder ID: " + data._id);

    form.reset(); // clear the form
  } 
  catch (err) {
    console.error("Error:", err);
    alert("Failed to place order. 😢");
  }
});
