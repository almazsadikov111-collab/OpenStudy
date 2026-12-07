const words = [
  {word:"Sustainable",definition:"Able to continue over time without causing harm or using too many resources.",example:"Governments should invest in sustainable transport."},
  {word:"Significant",definition:"Large or important enough to be noticed or have an effect.",example:"Education can have a significant impact on employment."},
  {word:"Allocate",definition:"To give something officially to a particular person or purpose.",example:"Students should allocate enough time for revision."},
  {word:"Enhance",definition:"To improve the quality, value, or strength of something.",example:"Reading regularly can enhance your vocabulary."},
  {word:"Consequently",definition:"As a result; because of something that has happened.",example:"The cost increased; consequently, demand fell."}
];
let wordIndex = 0;
document.getElementById("next-word").addEventListener("click", () => {
  wordIndex = (wordIndex + 1) % words.length;
  const item = words[wordIndex];
  document.getElementById("word").textContent = item.word;
  document.getElementById("definition").textContent = item.definition;
  document.getElementById("example").textContent = item.example;
});

const storageKey = "openstudy-tasks-v1";
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { tasks = []; }
const list = document.getElementById("task-list");
const empty = document.getElementById("empty-tasks");
const count = document.getElementById("task-count");
function saveTasks(){ localStorage.setItem(storageKey, JSON.stringify(tasks)); }
function renderTasks(){
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if(task.done) li.classList.add("done");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task complete");
    checkbox.addEventListener("change", () => { tasks[index].done = checkbox.checked; saveTasks(); renderTasks(); });
    const label = document.createElement("span"); label.textContent = task.text;
    const remove = document.createElement("button"); remove.className = "delete"; remove.textContent = "Delete";
    remove.addEventListener("click", () => { tasks.splice(index,1); saveTasks(); renderTasks(); });
    li.append(checkbox,label,remove); list.append(li);
  });
  const completed = tasks.filter(t => t.done).length;
  count.textContent = `${completed} / ${tasks.length} completed`;
  empty.hidden = tasks.length > 0;
}
document.getElementById("task-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if(!text) return;
  tasks.push({text,done:false}); input.value = ""; saveTasks(); renderTasks(); input.focus();
});
renderTasks();
