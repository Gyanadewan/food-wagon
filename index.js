const foodDatafetch = fetch ("/food.json")
.then (res => res.json())
.then (data => {
   showFoodData (data)
})

const showFoodData = (data) =>{
 const foodCardContainer = document.getElementById("foodCard-container")
   data.forEach(food => {
     const div = document.createElement("div");
        div.className =
      "bg-white mt-10 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition";

    div.innerHTML = `
      <img
        class="w-full h-52 object-cover"
        src="${food.image}"
        alt="${food.name}"
      />

      <div class="p-4">
        <h2 class="text-xl font-bold">${food.name}</h2>

        <p class="text-gray-500">
          Category: ${food.category}
        </p>

        <p class="text-yellow-500 font-semibold">
          ⭐ ${food.rating}
        </p>

        <p class="text-orange-500 text-lg font-bold mt-2">
          ৳${food.price}
        </p>

        <button onclick="orderHandler()" class="w-full hover:bg-purple-500 hover:text-white transition duration-700 hover:scale-105  mt-4 bg-yellow-400 py-2 rounded-lg font-semibold">
          Order Now
        </button>
      </div>
    `
      foodCardContainer.appendChild(div)
   });
   
}


const orderHandler=()=>{
   window.location.href = "login.html";
}