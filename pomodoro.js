const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("task-list");

function addTask() {
  const task = inputBox.value.trim();
  if (task === "") {
    return;
  }
  const li = document.createElement("li");
  li.innerHTML = `<input type="checkbox" onchange="toggleTask(event)" /> <span class="task-text">${task}</span> <button onclick="deleteTask(event)">Delete</button>`;
  listContainer.appendChild(li);
  inputBox.value = "";
}

function deleteTask(event) {
  const li = event.target.parentElement;
  li.remove();
}

function toggleTask(event) {
  const li = event.target.parentElement;
  if (event.target.checked) {
    li.classList.add("checked");
  } else {
    li.classList.remove("checked");
  }
  li.querySelectorAll("button[onclick^='editTask']").forEach((button) => {
    button.remove();
  });
}


function calcCountdown(distance) {
  const totalSeconds = Math.max(0, Math.ceil(distance / 1000));
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return { minutes, seconds };
}

let timerInterval;

function startTimer() {
  if (timerInterval) {
    return;
  }

  const endTime = Date.now() + 25 * 60 * 1000;

  function updateCountdown() {
    const distance = endTime - Date.now();
    const { minutes, seconds } = calcCountdown(distance);

    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

    if (distance <= 0) {
      clearInterval(timerInterval);
      timerInterval = undefined;
    }
  }

  updateCountdown();
  timerInterval = setInterval(updateCountdown, 1000);
}
