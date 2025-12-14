"use strict";

let btn = document.querySelector(".btn");
let list_div = document.querySelector(".list");
let text = document.getElementById("text");

btn.addEventListener("click", function Add() {
  if (text.value.trim() == "") {
    alert("enter text");
    return;
  }

  let task_div = document.createElement("div");
  task_div.classList.add("task");

  let task_text = document.createElement("span");
  task_text.classList.add("task-text");

  let task_actions = document.createElement("div");
  task_actions.classList.add("task-actions");

  let btn_done = document.createElement("button");
  btn_done.classList.add("done");
  btn_done.textContent = "✔";
  btn_done.addEventListener("click", () => {
    task_div.classList.toggle("completed");
  });

  let btn_del = document.createElement("button");
  btn_del.classList.add("delete");
  btn_del.textContent = "✖";
  btn_del.addEventListener("click", function del() {
    task_div.remove();
  });

  task_div.append(task_text);
  task_div.append(task_actions);
  task_actions.append(btn_done);
  task_actions.append(btn_del);

  task_text.textContent = text.value;

  list_div.append(task_div);
  text.value = "";
});

text.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    btn.click();
  }
});
