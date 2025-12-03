let taskData = {};
const todo = document.querySelector("#js-todo");
const inProgress = document.querySelector("#js-in-progress");
const done = document.querySelector("#js-done");
const columns = [todo, inProgress, done];

//Load from Local Storage
function loadFromLocalStorage() {
  const saveData = localStorage.getItem("tasks");
  if (saveData) {
    const allTasks = JSON.parse(saveData);

    //Getting task for TODO column from local storage
    if (allTasks["js-todo"]) {
      allTasks["js-todo"].forEach((taskInfo) => {
        const div = document.createElement("div");
        div.setAttribute("draggable", "true");
        div.classList.add("task");

        div.innerHTML = `
          <h2>${taskInfo.title}</h2>
          <p>${taskInfo.desc}</p>
          <button class="btn-delete">Delete</button>
        `;
        todo.appendChild(div);
        div.addEventListener("dragstart", () => {
          draggedTask = div;
        });
      });
    }

    //Getting task for IN PROGRESS column from local storage
    if (allTasks["js-in-progress"]) {
      allTasks["js-in-progress"].forEach((taskInfo) => {
        const div = document.createElement("div");
        div.setAttribute("draggable", "true");
        div.classList.add("task");

        div.innerHTML = `
          <h2>${taskInfo.title}</h2>
          <p>${taskInfo.desc}</p>
          <button class="btn-delete">Delete</button>
        `;
        inProgress.appendChild(div);
        div.addEventListener("dragstart", () => {
          draggedTask = div;
        });
      });
    }

    //Getting task for DONE column from local storage
    if (allTasks["js-done"]) {
      allTasks["js-done"].forEach((taskInfo) => {
        const div = document.createElement("div");
        div.setAttribute("draggable", "true");
        div.classList.add("task");

        div.innerHTML = `
          <h2>${taskInfo.title}</h2>
          <p>${taskInfo.desc}</p>
          <button class="btn-delete">Delete</button>
        `;
        done.appendChild(div);
        div.addEventListener("dragstart", () => {
          draggedTask = div;
        });
      });
    }
  }
}

loadFromLocalStorage();

//Make the Task draggable
const tasks = document.querySelectorAll(".task");

let draggedTask = null;

function updateCounts() {
  [todo, inProgress, done].forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    count.innerHTML = tasks.length;
  });
}

updateCounts();

tasks.forEach((task) => {
  task.addEventListener("dragstart", () => {
    draggedTask = task;
  });
});

inProgress.addEventListener("dragenter", () => {
  inProgress.classList.add("hover-over");
});
inProgress.addEventListener("dragleave", () => {
  inProgress.classList.remove("hover-over");
});
todo.addEventListener("dragenter", () => {
  todo.classList.add("hover-over");
});
todo.addEventListener("dragleave", () => {
  todo.classList.remove("hover-over");
});
done.addEventListener("dragenter", () => {
  done.classList.add("hover-over");
});
done.addEventListener("dragleave", () => {
  done.classList.remove("hover-over");
});

inProgress.addEventListener("dragover", (e) => {
  e.preventDefault();
});
todo.addEventListener("dragover", (e) => {
  e.preventDefault();
});
done.addEventListener("dragover", (e) => {
  e.preventDefault();
});

inProgress.addEventListener("drop", () => {
  inProgress.appendChild(draggedTask);
  inProgress.classList.remove("hover-over");
  updateCounts();

  //Updating task in local storage for this column
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    taskData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
  });
});
todo.addEventListener("drop", () => {
  todo.appendChild(draggedTask);
  todo.classList.remove("hover-over");
  updateCounts();

  //Updating task in local storage for this column
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    taskData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
  });
});
done.addEventListener("drop", () => {
  done.appendChild(draggedTask);
  done.classList.remove("hover-over");
  updateCounts();

  //Updating task in local storage for this column
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    taskData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
  });
});

//ADD NEW TASK
const toggleModal = document.querySelector("#js-toggle-modal");
const modal = document.querySelector(".modal-add-new-task");
const addTaskBtn = document.querySelector("#js-add-task");

toggleModal.addEventListener("click", () => {
  modal.classList.add("active");
});

document.querySelector(".bg").addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskBtn.addEventListener("click", () => {
  const taskTitle = document.querySelector(".js-task-title").value;
  const taskDesc = document.querySelector(".js-task-desc").value;

  const div = document.createElement("div");
  div.classList.add("task");
  div.setAttribute("draggable", "true");
  if (taskTitle) {
    div.innerHTML = `
      <h2>${taskTitle}</h2>
      <p>${taskDesc}</p>
      <button class="btn-delete">Delete</button>
    `;
    todo.appendChild(div);
    updateCounts();

    document.querySelector(".js-task-title").value = "";
    document.querySelector(".js-task-desc").value = "";

    //Updating local storage
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      taskData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").innerText,
          desc: t.querySelector("p").innerText,
        };
      });

      localStorage.setItem("tasks", JSON.stringify(taskData));
    });
  }

  div.addEventListener("dragstart", () => {
    draggedTask = div;
  });

  modal.classList.remove("active");
});

//DELETE TASK
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-delete")) {
    e.target.parentElement.remove();

    updateCounts();

    // Update local storage
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      taskData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").innerText,
          desc: t.querySelector("p").innerText,
        };
      });

      localStorage.setItem("tasks", JSON.stringify(taskData));
    });
  }
});
