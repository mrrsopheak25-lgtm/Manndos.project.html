// ===== PET CLICK → PAYMENT =====
document.querySelectorAll(".pet-card").forEach(card=>{
  card.addEventListener("click",()=>{
    document.getElementById("petName").value = card.dataset.name;
    document.getElementById("total").value = "$" + card.dataset.price;
    location.hash = "payment";
  });
});

// ===== METHOD SWITCH =====
const abaBtn = document.getElementById("abaBtn");
const visaBtn = document.getElementById("visaBtn");
const abaBox = document.getElementById("abaBox");
const visaBox = document.getElementById("visaBox");

abaBtn.onclick = ()=>{
  abaBtn.classList.add("active");
  visaBtn.classList.remove("active");
  abaBox.classList.remove("hide");
  visaBox.classList.add("hide");
};

visaBtn.onclick = ()=>{
  visaBtn.classList.add("active");
  abaBtn.classList.remove("active");
  visaBox.classList.remove("hide");
  abaBox.classList.add("hide");
};
