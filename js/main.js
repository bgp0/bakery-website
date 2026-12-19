// Golden Crumb — demo interactions (no external dependencies)
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Menu tabs with arrow-key navigation
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) { event.preventDefault(); selectTab(next, true); }
    });
  });

  // Pre-order basket calculator
  var products = [
    { id: "sourdough", name: "Country sourdough", note: "48-hour levain loaf", price: 7.5 },
    { id: "croissant", name: "Butter croissant", note: "Box of one, still flaky", price: 4.25 },
    { id: "bun", name: "Cardamom morning bun", note: "Our signature pastry", price: 4.75 },
    { id: "focaccia", name: "Rosemary focaccia", note: "Olive oil and flaky salt", price: 6.5 },
    { id: "torte", name: "Dark chocolate torte slice", note: "Flourless, sea salt finish", price: 6.5 },
    { id: "brioche", name: "Brioche loaf", note: "For weekend French toast", price: 9.0 }
  ];
  var quantities = {};
  products.forEach(function (p) { quantities[p.id] = 0; });

  var itemsEl = document.getElementById("basket-items");
  var linesEl = document.getElementById("basket-lines");
  var totalEl = document.getElementById("basket-total");
  var noteEl = document.getElementById("basket-note");

  function money(value) { return "$" + value.toFixed(2); }

  products.forEach(function (product) {
    var card = document.createElement("article");
    card.className = "basket-item";
    card.innerHTML =
      "<h3></h3><p></p>" +
      '<div class="qty">' +
      '<button type="button" data-step="-1" aria-label="Remove one"></button>' +
      "<output>0</output>" +
      '<button type="button" data-step="1" aria-label="Add one"></button>' +
      '<span class="unit"></span></div>';
    card.querySelector("h3").textContent = product.name;
    card.querySelector("p").textContent = product.note;
    card.querySelector('[data-step="-1"]').textContent = "−";
    card.querySelector('[data-step="1"]').textContent = "+";
    card.querySelector('[data-step="-1"]').setAttribute("aria-label", "Remove one " + product.name);
    card.querySelector('[data-step="1"]').setAttribute("aria-label", "Add one " + product.name);
    card.querySelector(".unit").textContent = money(product.price) + " each";
    card.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        var step = Number(button.getAttribute("data-step"));
        quantities[product.id] = Math.min(24, Math.max(0, quantities[product.id] + step));
        card.querySelector("output").textContent = quantities[product.id];
        renderBasket();
      });
    });
    product.output = card.querySelector("output");
    itemsEl.appendChild(card);
  });

  function renderBasket() {
    var total = 0;
    var count = 0;
    linesEl.innerHTML = "";
    products.forEach(function (product) {
      var qty = quantities[product.id];
      if (qty > 0) {
        total += qty * product.price;
        count += qty;
        var line = document.createElement("li");
        var label = document.createElement("span");
        label.textContent = qty + " × " + product.name;
        var amount = document.createElement("span");
        amount.textContent = money(qty * product.price);
        line.appendChild(label);
        line.appendChild(amount);
        linesEl.appendChild(line);
      }
    });
    if (count === 0) {
      linesEl.innerHTML = '<li class="empty">Nothing yet — add something delicious.</li>';
      noteEl.textContent = "Pickup from 7am tomorrow.";
    } else {
      noteEl.textContent = count + (count === 1 ? " item" : " items") +
        " reserved for pickup from 7am tomorrow." +
        (total >= 25 ? " A free morning bun is on us!" : "");
    }
    totalEl.textContent = money(total);
  }
  renderBasket();

  document.getElementById("basket-clear").addEventListener("click", function () {
    products.forEach(function (product) {
      quantities[product.id] = 0;
      product.output.textContent = "0";
    });
    renderBasket();
  });

  // Contact form validation
  var form = document.getElementById("contact-form");
  var errorEl = document.getElementById("form-error");
  var successEl = document.getElementById("form-success");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();
    var problem = "";
    if (!name) problem = "Please tell us your name.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = "Please enter a valid email address.";
    else if (message.length < 5) problem = "Please write a short message.";
    if (problem) {
      errorEl.textContent = problem;
      errorEl.hidden = false;
      successEl.hidden = true;
      return;
    }
    errorEl.hidden = true;
    successEl.textContent = "Thanks, " + name.split(" ")[0] + "! We will reply within one working day.";
    successEl.hidden = false;
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
