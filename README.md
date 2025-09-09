# Task Tracker CLI

A simple command-line tool for managing tasks using a local JSON file.

## Project URL for roadmap.sh: https://roadmap.sh/projects/task-tracker
## Features

- Add new tasks with descriptions
- Update existing tasks
- Delete tasks
- Mark tasks as "in-progress" or "done"
- List all tasks or filter by status
- Stores tasks in a JSON file (`tasks.json` by default)

## Installation

1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone this repository or copy `task-cli.js` to your project directory.
3. (Optional) Make the script executable:
   ```sh
   chmod +x task-cli.js
   ```

## Usage

Run the CLI using Node.js:

```sh
node task-cli.js <command> [arguments]
```

Or, if made executable:

```sh
./task-cli.js <command> [arguments]
```

### Commands

- `add <description>`  
  Add a new task with the given description.

- `update <id> <description>`  
  Update the description of the task with the specified ID.

- `delete <id>`  
  Delete the task with the specified ID.

- `mark-in-progress <id>`  
  Mark the task with the specified ID as "in-progress".

- `mark-done <id>`  
  Mark the task with the specified ID as "done".

- `list [status]`  
  List tasks. Optionally filter by status (`todo`, `in-progress`, `done`). Default is `all`.

### Examples

```sh
node task-cli.js add "Write documentation"
node task-cli.js list
node task-cli.js update 1 "Write detailed documentation"
node task-cli.js mark-in-progress 1
node task-cli.js mark-done 1
node task-cli.js delete 1
```

## Configuration

- By default, tasks are stored in `tasks.json` in the current directory.
- To use a different file, set the `TASKS_FILE` environment variable:
  ```sh
  TASKS_FILE=./mytasks.json node task-cli.js list
  ```
