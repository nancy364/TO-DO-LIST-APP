
const input1 = document.querySelector(".input1");
const addBtn = document.querySelector(".btn1");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const text = input1.value.trim();
  if (text === "") return alert("Please enter a task!");

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  // ✔ Mark Complete
  const markBtn = document.createElement("button");
  markBtn.textContent = "✔";
  markBtn.onclick = () => {
    li.classList.toggle("done");
    markBtn.style.backgroundColor = li.classList.contains("done") ? "green" : "white";
  };

  // ✏ Edit Inline
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏";
  editBtn.onclick = () => {
    const box = document.createElement("input");
    box.value = span.textContent;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "💾";

    saveBtn.onclick = () => {
      if (box.value.trim() !== "") span.textContent = box.value.trim();
      box.remove();
      saveBtn.remove();
      editBtn.style.display = "inline";
    };

    editBtn.style.display = "none";
    li.insertBefore(box, editBtn);
    li.insertBefore(saveBtn, editBtn);
    box.focus();
  };

  // 🗑 Delete
  const delBtn = document.createElement("button");
  delBtn.textContent = "🗑";
  delBtn.onclick = () => li.remove();

  li.append(span, markBtn, editBtn, delBtn);
  taskList.appendChild(li);
  input1.value = "";
});


