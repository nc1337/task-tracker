#!usr/bin/env node

const fs = require('fs');
const args = process.argv.slice(2);
const command = args[0];
const FILE_PATH = process.env.TASK_FILE || "./tasks.json";

function readTasks() {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];
    const data = fs.readFileSync(FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading file:', err);
  }
}

function writeTasks(tasks) {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(tasks));
  } catch (err) {
    console.error('Error writing file:', err);
  }
}

function validateId(id) {
  if (isNaN(id) || id <= 0) {
    console.error('Invalid task ID');
    process.exit(1);
  }
}

function validateDescription(description) {
  if (!description || typeof description !== 'string' || !description.trim()) {
    console.error('Invalid task description');
    process.exit(1);
  }
}

function addTask(description) {
  validateDescription(description);
  const tasks = readTasks();
  const lastid = tasks.length ? tasks[tasks.length - 1].id : 0;
  const now = new Date().toISOString();
  const newTask = { 
    id: lastid + 1,
    description: description.trim(),
    status: 'todo',
    createdAt: now,
    updatedAt: now 
  };
  tasks.push(newTask);
  writeTasks(tasks);
  console.log(`Task added successfully (ID: ${lastid + 1})`);
}

function updateTask(id, description) {
  validateId(id);
  validateDescription(description);
  const tasks = readTasks();
  const idx = tasks.findIndex((task) => task.id === id);
  if (idx === -1) {
    console.error('Task not found');
    return;
  }
  tasks[idx].description = description.trim();
  tasks[idx].updatedAt = new Date().toISOString();
  writeTasks(tasks);
  console.log(`Task updated successfully (ID: ${task.id})`);
}

function markStatus(id, status) {
  validateId(id);
  const tasks = readTasks();
  const idx = tasks.findIndex((task) => task.id === id);
  if (idx === -1) { 
    console.error('Task not found');
    process.exit(1);
  }
  tasks[idx].status = status;
  tasks[idx].updatedAt = new Date().toISOString();
  writeTasks(tasks);
  console.log(`Task marked as ${status} (ID: ${id})`);
}

function deleteTask(id) {
  validateId(id);
  const tasks = readTasks();
  const updatedTasks = tasks.filter((task) => task.id !== id);
  if (updatedTasks.length === tasks.length) {
    console.error('Task not found');
    process.exit(1);
  }
  writeTasks(updatedTasks);
  console.log(`Task deleted successfully (ID: ${id})`);
}

function showTask(task) {
  console.log(`${task.id}. [${task.status}] ${task.description} (Created: ${task.createdAt}, Updated: ${task.updatedAt})`);
}

function listTasks(filter) {
  const tasks = readTasks();
  const filteredTasks = filter === 'all' ? tasks : tasks.filter(task => task.status === filter);
  if (filteredTasks.length === 0) {
    console.log('No tasks found');
    return;
  }
  filteredTasks.forEach(showTask);
}

switch (command) {
  case 'add':
    addTask(args[1])
    break;
  case 'update':
    updateTask(Number(args[1]), args[2]);
    break;
  case 'delete':
    deleteTask(Number(args[1]));
    break;
  case 'mark-in-progress':
    markStatus(Number(args[1]), 'in-progress');
    break;
  case 'mark-done':
    markDone(Number(args[1]), 'done');
    break;
  case 'list':
    listTasks(args[1] || 'all');
    break;
  default:
    console.log('Usage: add|update|mark-in-progress|mark-done|delete|list [args]');
}
