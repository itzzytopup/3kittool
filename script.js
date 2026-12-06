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

  var url =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
    encodeURIComponent(data);

  result.innerHTML =
    '<img src="' + url + '" alt="Generated QR Code" width="220" height="220">';
});

// 3. Password Generator
function makePass() {
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";
  var res = "";
  for (var i = 0; i < 14; i++) {
    res += chars.charAt(Math.floor(Math.random() * chars.length));
  }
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
