// Tab Switching
document.querySelectorAll(".tab-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".tab-btn").forEach(function(b) { b.classList.remove("active"); });
    document.querySelectorAll(".tool-panel").forEach(function(p) { p.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById(btn.getAttribute("data-target")).classList.add("active");
  });
});

// 1. FF Name Generator
var nameInput = document.getElementById("nameInput");
var nameList = document.getElementById("nameList");
var styles = [
  function(n) { return "꧁༒☬" + n + "☬༒꧂"; },
  function(n) { return "★彡[" + n + "]彡★"; },
  function(n) { return "⚡『" + n + "』⚡"; },
  function(n) { return "亗 " + n + " 亗"; },
  function(n) { return "×͜× ┊ " + n + " ┊ ×͜×"; },
  function(n) { return "♛ " + n + " ♛"; }
];

function updateNames() {
  var val = nameInput.value.trim() || "Player";
  nameList.innerHTML = "";
  styles.forEach(function(fn) {
    var styled = fn(val);
    var div = document.createElement("div");
    div.className = "name-item";
    var span = document.createElement("span");
    span.textContent = styled;
    var btn = document.createElement("button");
    btn.className = "copy-sm";
    btn.textContent = "Copy";
    btn.addEventListener("click", function() {
      navigator.clipboard.writeText(styled);
      btn.textContent = "Copied!";
      setTimeout(function() { btn.textContent = "Copy"; }, 1200);
    });
    div.appendChild(span);
    div.appendChild(btn);
    nameList.appendChild(div);
  });
}
nameInput.addEventListener("input", updateNames);
updateNames();

// 2. QR Generator
document.getElementById("qrBtn").addEventListener("click", function() {
  var data = document.getElementById("qrInput").value.trim();
  var result = document.getElementById("qrResult");
  if (!data) {
    result.textContent = "Enter text or a URL";
    return;
  }
  var url = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(data);
  result.innerHTML = '<img src="' + url + '" alt="Generated QR Code" width="220" height="220">';
});

// 3. Password Generator
function makePass() {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
  var res = "";
  for (var i = 0; i < 14; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
  document.getElementById("passOutput").value = res;
}
document.getElementById("genPassBtn").addEventListener("click", makePass);
document.getElementById("copyPassBtn").addEventListener("click", function() {
  navigator.clipboard.writeText(document.getElementById("passOutput").value);
  alert("Password Copied!");
});
makePass();

// 4. Word Counter
document.getElementById("wordInput").addEventListener("input", function() {
  var txt = this.value;
  var words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
  document.getElementById("wordCount").textContent = words;
  document.getElementById("charCount").textContent = txt.length;
  document.getElementById("lineCount").textContent = txt ? txt.split(/\r\n|\r|\n/).length : 0;
});

// 5. BMI Calculator: metric units (kg and cm)
document.getElementById("bmiBtn").addEventListener("click", function() {
  var weight = Number(document.getElementById("bmiWeight").value);
  var heightCm = Number(document.getElementById("bmiHeight").value);
  var output = document.getElementById("bmiResult");
  if (!Number.isFinite(weight) || !Number.isFinite(heightCm) || weight <= 0 || heightCm <= 0) {
    output.textContent = "Please enter a valid weight and height.";
    return;
  }
  var bmi = weight / Math.pow(heightCm / 100, 2);
  var category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy range" : bmi < 30 ? "Overweight" : "Obesity range";
  output.textContent = "Your BMI is " + bmi.toFixed(1) + " (" + category + ").";
});

// 6. Time Zone Converter
var timeZoneSelects = [document.getElementById("fromTimezone"), document.getElementById("toTimezone")];
var timeZones = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [
  "UTC", "Asia/Colombo", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Asia/Tokyo",
  "Europe/London", "Europe/Paris", "America/New_York", "America/Los_Angeles", "Australia/Sydney"
];
timeZoneSelects.forEach(function(select) {
  timeZones.forEach(function(zone) {
    var option = document.createElement("option");
    option.value = zone;
    option.textContent = zone.replace(/_/g, " ");
    select.appendChild(option);
  });
});
document.getElementById("fromTimezone").value = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
document.getElementById("toTimezone").value = "Asia/Colombo";
var now = new Date();
var localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
document.getElementById("timeInput").value = localDateTime;

document.getElementById("timeBtn").addEventListener("click", function() {
  var value = document.getElementById("timeInput").value;
  var fromZone = document.getElementById("fromTimezone").value;
  var toZone = document.getElementById("toTimezone").value;
  var output = document.getElementById("timeResult");
  if (!value) {
    output.textContent = "Choose a date and time to convert.";
    return;
  }
  // Interpret the entered wall-clock time in the selected source zone, including DST.
  var parts = value.split(/[-T:]/).map(Number);
  var desired = Date.UTC(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
  var instant = new Date(desired);
  for (var i = 0; i < 3; i++) {
    var formatted = new Intl.DateTimeFormat("en-CA", {
      timeZone: fromZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(instant);
    var fields = {};
    formatted.forEach(function(part) { if (part.type !== "literal") fields[part.type] = Number(part.value); });
    var represented = Date.UTC(fields.year, fields.month - 1, fields.day, fields.hour, fields.minute);
    instant = new Date(instant.getTime() + desired - represented);
  }
  var converted = new Intl.DateTimeFormat(undefined, {
    timeZone: toZone, dateStyle: "full", timeStyle: "short"
  }).format(instant);
  output.textContent = converted + " (" + toZone + ")";
});

// 7. Currency Converter (public exchange-rate endpoint; no API key required)
var currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR", "LKR", "NZD", "SGD", "AED", "KRW", "THB"];
[document.getElementById("currencyFrom"), document.getElementById("currencyTo")].forEach(function(select) {
  currencies.forEach(function(code) {
    var option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    select.appendChild(option);
  });
});
document.getElementById("currencyFrom").value = "USD";
document.getElementById("currencyTo").value = "LKR";
document.getElementById("currencyBtn").addEventListener("click", async function() {
  var amount = Number(document.getElementById("currencyAmount").value);
  var from = document.getElementById("currencyFrom").value;
  var to = document.getElementById("currencyTo").value;
  var output = document.getElementById("currencyResult");
  if (!Number.isFinite(amount) || amount < 0) {
    output.textContent = "Please enter a valid amount.";
    return;
  }
  output.textContent = "Loading latest available rate…";
  try {
    var response = await fetch("https://open.er-api.com/v6/latest/" + encodeURIComponent(from));
    if (!response.ok) throw new Error("Rate service unavailable");
    var data = await response.json();
    if (data.result !== "success" || !data.rates || !data.rates[to]) throw new Error("Rate not available");
    var rate = data.rates[to];
    output.textContent = amount.toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + from + " = " +
      (amount * rate).toLocaleString(undefined, { maximumFractionDigits: 2 }) + " " + to + " (rate: " + rate + ")";
  } catch (error) {
    output.textContent = "Could not get exchange rates. Check your internet connection and try again.";
  }
});
