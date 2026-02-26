const list = document.getElementById("myUL");
const input = document.getElementById("myInput");

// Initialize existing list items
document.querySelectorAll("#myUL li").forEach(li => {
  addCloseButton(li);
});

// Toggle checked state
list.onclick = function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  }
};

// Add new task
function newElement() {
  const value = input.value.trim();

  if (value === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = value;

  addCloseButton(li);
  list.appendChild(li);

  input.value = "";
}

// Add delete button with confirmation
function addCloseButton(li) {
  const span = document.createElement("span");
  span.className = "close";
  span.innerHTML = "&times;";

 span.onclick = function (e) {
  e.stopPropagation();
  if (confirm("Are you sure you want to delete this task?")) {
    li.remove();
  }
};
  li.appendChild(span);
}

// Enter key support
input.onkeyup = function (e) {
  if (e.key === "Enter") {
    newElement();
  }
};
