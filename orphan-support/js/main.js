/* ============================================
   main.js - Home page
   - Counter animation for stats
   - Seeds default data on first visit
   ============================================ */

// Seed sample data so the site is not empty
(function seedData() {
  // Force re-seed if old small list exists
  const existing = JSON.parse(localStorage.getItem("needs") || "[]");
  if (existing.length < 30) {
    const sampleNeeds = [
      { id: 101, ngo: "Sunshine Orphanage",   location: "Mumbai",     item: "Notebook",     quantity: 50 },
      { id: 102, ngo: "Hope Children Home",   location: "Delhi",      item: "Shoes",        quantity: 25 },
      { id: 103, ngo: "Little Angels NGO",    location: "Pune",       item: "Milk Powder",  quantity: 20 },
      { id: 104, ngo: "Care & Share",         location: "Chennai",    item: "Soap",         quantity: 40 },
      { id: 105, ngo: "CareFirst Orphanage",  location: "Bengaluru",  item: "School Bag",   quantity: 30 },
      { id: 106, ngo: "Bright Future NGO",    location: "Hyderabad",  item: "Blankets",     quantity: 15 },
      { id: 107, ngo: "Helping Hands",        location: "Kolkata",    item: "Toys",         quantity: 35 },
      { id: 108, ngo: "Smile Foundation",     location: "Jaipur",     item: "Toothpaste",   quantity: 60 },
      { id: 109, ngo: "Akshaya Trust",        location: "Coimbatore", item: "Rice Bag",     quantity: 100 },
      { id: 110, ngo: "Asha Kiran NGO",       location: "Lucknow",    item: "Pencils",      quantity: 200 },
      { id: 111, ngo: "Snehalaya Home",       location: "Ahmednagar", item: "Sweaters",     quantity: 45 },
      { id: 112, ngo: "Balgram NGO",          location: "Indore",     item: "Story Books",  quantity: 70 },
      { id: 113, ngo: "Anandwan Trust",       location: "Nagpur",     item: "Bedsheets",    quantity: 25 },
      { id: 114, ngo: "Prerana Children",     location: "Bhopal",     item: "School Uniforms", quantity: 30 },
      { id: 115, ngo: "Udaan Foundation",     location: "Patna",      item: "Crayons",      quantity: 80 },
      { id: 116, ngo: "Nirmala Niketan",      location: "Goa",        item: "Slippers",     quantity: 40 },
      { id: 117, ngo: "Mother Teresa Home",   location: "Kolkata",    item: "Hair Oil",     quantity: 50 },
      { id: 118, ngo: "Bal Anand NGO",        location: "Mumbai",     item: "Geometry Box", quantity: 60 },
      { id: 119, ngo: "Door Step School",     location: "Pune",       item: "Lunch Boxes",  quantity: 35 },
      { id: 120, ngo: "Chinmaya Mission",     location: "Mysuru",     item: "Water Bottles", quantity: 45 },
      { id: 121, ngo: "Vatsalya Trust",       location: "Vadodara",   item: "Towels",       quantity: 30 },
      { id: 122, ngo: "Mukti Sadan",          location: "Chandigarh", item: "Sandals",      quantity: 20 },
      { id: 123, ngo: "Aanchal Orphanage",    location: "Surat",      item: "Bedsheets",    quantity: 25 },
      { id: 124, ngo: "Roshni Foundation",    location: "Nashik",     item: "Sweets",       quantity: 100 },
      { id: 125, ngo: "Goonj NGO",            location: "Delhi",      item: "Used Clothes", quantity: 150 },
      { id: 126, ngo: "Pratham Foundation",   location: "Mumbai",     item: "Story Books",  quantity: 90 },
      { id: 127, ngo: "Save the Children",    location: "Bengaluru",  item: "First Aid Kit", quantity: 20 },
      { id: 128, ngo: "Akanksha Foundation",  location: "Pune",       item: "Pens",         quantity: 250 },
      { id: 129, ngo: "Magic Bus India",      location: "Mumbai",     item: "Footballs",    quantity: 20 },
      { id: 130, ngo: "Snehasagar Home",      location: "Mangalore",  item: "Mosquito Nets", quantity: 30 },
      { id: 131, ngo: "Karuna Trust",         location: "Kochi",      item: "Medicines",    quantity: 50 },
      { id: 132, ngo: "Ashraya NGO",          location: "Hubli",      item: "Notebooks",    quantity: 80 },
      { id: 133, ngo: "Sevalaya",             location: "Chennai",    item: "School Bags",  quantity: 40 },
      { id: 134, ngo: "Bhumi NGO",            location: "Bengaluru",  item: "Color Boxes",  quantity: 60 },
      { id: 135, ngo: "Make A Difference",    location: "Hyderabad",  item: "Calculators",  quantity: 15 },
      { id: 136, ngo: "Salaam Baalak Trust",  location: "Delhi",      item: "Winter Caps",  quantity: 70 },
      { id: 137, ngo: "Shishu Mandir",        location: "Bengaluru",  item: "Soap Bars",    quantity: 100 },
      { id: 138, ngo: "Iskcon Food Relief",   location: "Vrindavan",  item: "Dal Packets",  quantity: 80 },
      { id: 139, ngo: "Ramakrishna Mission",  location: "Belur",      item: "Rice",         quantity: 200 },
      { id: 140, ngo: "Childline India",      location: "Mumbai",     item: "Stationery Kit", quantity: 55 },
      { id: 141, ngo: "Apnalaya NGO",         location: "Mumbai",     item: "School Shoes", quantity: 30 },
      { id: 142, ngo: "Deepalaya Society",    location: "Delhi",      item: "Sweaters",     quantity: 35 }
    ];
    localStorage.setItem("needs", JSON.stringify(sampleNeeds));
  }
  if (!localStorage.getItem("donations")) localStorage.setItem("donations", "[]");
  if (!localStorage.getItem("users"))     localStorage.setItem("users", "[]");
  if (!localStorage.getItem("chats"))     localStorage.setItem("chats", "{}");

  // Seed sample events
  if (!localStorage.getItem("events")) {
    const sampleEvents = [
      { id: 201, type: "Festival", title: "Diwali Celebration", ngo: "Sunshine Orphanage",  location: "Mumbai",    date: "2025-11-01", note: "Need sweets, candles & new clothes for 80 kids." },
      { id: 202, type: "Birthday", title: "Sita's 8th Birthday", ngo: "Hope Children Home",  location: "Delhi",     date: "2025-10-26", note: "Cake, gifts and a small party for Sita." },
      { id: 203, type: "Festival", title: "Christmas Joy",      ngo: "Mother Teresa Home",  location: "Kolkata",   date: "2025-12-25", note: "Toys, cakes and warm clothes for children." },
      { id: 204, type: "Birthday", title: "Ravi's 10th Birthday", ngo: "Little Angels NGO", location: "Pune",      date: "2025-11-14", note: "Cricket bat, story books and chocolates." },
      { id: 205, type: "Festival", title: "Pongal Feast",       ngo: "Sevalaya",            location: "Chennai",   date: "2026-01-14", note: "Rice, jaggery, sugarcane and new dresses." },
      { id: 206, type: "Festival", title: "Eid Celebration",    ngo: "Karuna Trust",        location: "Kochi",     date: "2026-03-31", note: "Sheer khurma ingredients and new kurta sets." }
    ];
    localStorage.setItem("events", JSON.stringify(sampleEvents));
  }
})();

// Counter animation for the stats numbers
function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-target"));
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current + "+";
  }, 25);
}

window.addEventListener("load", () => {
  document.querySelectorAll(".stat-number").forEach(animateCounter);
});
