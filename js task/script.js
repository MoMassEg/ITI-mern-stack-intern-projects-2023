document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('task-form');
    const newTaskInput = document.getElementById('new-task');
    const todoList = document.getElementById('todo-list');
    const finishedList = document.getElementById('finished-list');

    taskForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            addTask(taskText);
            newTaskInput.value = '';
        }
    });

    function addTask(taskText, finished = false) {
        const li = document.createElement('li');
        li.textContent = taskText;

        const buttonContainer = document.createElement('div');

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'edit';
        editButton.addEventListener('click', () => editTask(li));

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete';
        deleteButton.addEventListener('click', () => deleteTask(li, finished));

        const finishButton = document.createElement('button');
        finishButton.textContent = 'Finish';
        finishButton.className = 'finish';
        finishButton.addEventListener('click', () => finishTask(li));

        buttonContainer.appendChild(editButton);
        buttonContainer.appendChild(deleteButton);
        if (!finished) {
            buttonContainer.appendChild(finishButton);
        }
        li.appendChild(buttonContainer);

        if (!finished) {
            todoList.appendChild(li);
        } else {
            finishedList.appendChild(li);
        }
    }

    function editTask(li) {
        const newTaskText = prompt('Edit your task:', li.firstChild.textContent);
        if (newTaskText !== null && newTaskText.trim() !== '') {
            li.firstChild.textContent = newTaskText;
        }
    }

    function deleteTask(li, finished) {
        if (finished) {
            finishedList.removeChild(li);
        } else {
            todoList.removeChild(li);
        }
    }

    function finishTask(li) {
        if (todoList.contains(li)) {
            todoList.removeChild(li);
            li.querySelector('.finish').remove();
            li.querySelector('.delete').remove();
            li.querySelector('.edit').remove();
            finishedList.appendChild(li);
        }
    }
});
