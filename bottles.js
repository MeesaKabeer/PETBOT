/**
 * bottles.js
 * Fetches bottles.json and renders product cards dynamically.
 */

document.addEventListener("DOMContentLoaded", () => {
  const cardsGrid = document.getElementById("bottlesGrid");

  fetch("bottles.json")
    .then((res) => {
      if (!res.ok) throw new Error("Could not load bottles.json");
      return res.json();
    })
    .then((data) => renderCards(data))
    .catch((err) => {
      console.error(err);
      cardsGrid.innerHTML = `
        <div class="col-12 text-center py-5 text-danger">
          <i class="bi bi-exclamation-circle fs-1"></i>
          <p class="mt-2">Failed to load products. Please try again later.</p>
        </div>`;
    });

  function renderCards(bottles) {
    if (!cardsGrid) return;

    cardsGrid.innerHTML = bottles
      .map(
        (bottle) => `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100 shadow-sm border-0 bottle-card">
          <div class="card-img-wrapper text-center p-3 bg-light">
            <img
              src="${bottle.image}"
              alt="${bottle.name}"
              class="img-fluid bottle-img"
              onerror="this.src='images/placeholder.png'"
            />
          </div>
          <div class="card-body d-flex flex-column">
            <span class="badge bg-primary bg-opacity-10 text-primary mb-2 align-self-start">
              ${bottle.category}
            </span>
            <h6 class="card-title fw-semibold text-dark mb-1">${bottle.name}</h6>
            <p class="card-text text-muted small mb-2">
              <i class="bi bi-layers me-1"></i>Material: <strong>${bottle.material}</strong><br>
              <i class="bi bi-arrow-down-up me-1"></i>Neck Size: <strong>${bottle.neckSize}</strong><br>
              <i class="bi bi-box me-1"></i>Weight: <strong>${bottle.weight}</strong>
            </p>
            <p class="text-primary fw-bold mb-3">$${bottle.price.toFixed(2)}</p>
            <button
              class="btn btn-primary btn-sm mt-auto w-100"
              onclick="viewBottleDetails(${bottle.id})"
            >
              View Details
            </button>
          </div>
        </div>
      </div>`
      )
      .join("");
  }
});
document.querySelectorAll(".view-btn").forEach(btn => {

  btn.addEventListener("click", function () {

    document.getElementById("mTitle").innerText = this.dataset.title;
    document.getElementById("mImg").src = this.dataset.img;
    document.getElementById("mMaterial").innerText = this.dataset.material;
    document.getElementById("mNeck").innerText = this.dataset.neck;
    document.getElementById("mWeight").innerText = this.dataset.weight;
    document.getElementById("mPrice").innerText = this.dataset.price;
    document.getElementById("mDesc").innerText = this.dataset.desc;

    document.getElementById("mPdf").href = this.dataset.pdf;

  });

});

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.getElementById('mTitle').innerText = this.dataset.title;
    document.getElementById('mImg').src = this.dataset.img;
    document.getElementById('mMaterial').innerText = this.dataset.material;
    document.getElementById('mNeck').innerText = this.dataset.neck;
    document.getElementById('mWeight').innerText = this.dataset.weight;
    document.getElementById('mPrice').innerText = this.dataset.price;
    document.getElementById('mDesc').innerText = this.dataset.desc;
    document.getElementById('mPdf').href = this.dataset.pdf;
  });
});