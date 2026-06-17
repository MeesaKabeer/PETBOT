

document.addEventListener("DOMContentLoaded", () => {
  const cardsGrid = document.getElementById("jarsGrid");

  // Fetch the JSON data (ensure jars.json is in the same folder)
  fetch("jars.json")
    .then((res) => {
      if (!res.ok) throw new Error("Could not load jars.json");
      return res.json();
    })
    .then((data) => renderCards(data))
    .catch((err) => {
      console.error(err);
      if (cardsGrid) {
        cardsGrid.innerHTML = `
          <div class="col-12 text-center py-5 text-danger">
            <i class="bi bi-exclamation-circle fs-1"></i>
            <p class="mt-2">Failed to load products. Please try again later.</p>
          </div>`;
      }
    });

  function renderCards(jars) {
    if (!cardsGrid) return;

    cardsGrid.innerHTML = jars
      .map(
        (jar) => `
      <div class="col-md-4 d-flex justify-content-center">
        <div class="card mb-4 text-center" style="max-width: 300px;">
          <div class="row g-0">
            <div class="col-md-4">
              <img 
                src="${jar.image}" 
                class="img-fluid rounded-start" 
                alt="${jar.name}"
                onerror="this.src='images/placeholder.png'"
              />
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <h5 class="card-title text-primary">${jar.name}</h5>
                <p class="card-text">
                  Material: ${jar.material} <br> 
                  Neck Size: ${jar.neckSize} <br>
                  Weight: ${jar.weight}
                </p>
                <p class="card-title text-primary fw-bold">Price: $${jar.price.toFixed(2)}</p>
                <button 
                  class="btn btn-primary btn-sm" 
                  onclick="viewJarDetails(${jar.id})"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");
  }
});

function viewJarDetails(id) {
  // window.location.href = jar-detail.html?id=$ {id};
}


print("jars.js created successfully!")