const api = 'http://localhost:3000/tasks';

async function getTasks() {

    const response = await fetch(api);

    const data = await response.json();

    let output = '';

    data.forEach(task => {

        output += `
        <li>

            <span class="task-text ${task.status === 'Selesai' ? 'done' : ''}">
                ${task.title}
            </span>

            <div class="btn-group">

                <button
                    class="done-btn"
                    onclick="updateTask(${task.id})"
                >
                    Selesai
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    Hapus
                </button>

            </div>

        </li>
        `;
    });

    document.getElementById('list').innerHTML = output;
}

async function addTask() {

    const title = document.getElementById('title').value;

    if(title === '') return;

    await fetch(api, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            title
        })

    });

    document.getElementById('title').value = '';

    getTasks();
}

async function deleteTask(id) {

    await fetch(`${api}/${id}`, {
        method: 'DELETE'
    });

    getTasks();
}

async function updateTask(id) {

    await fetch(`${api}/update/${id}`, {
        method: 'PUT'
    });

    getTasks();
}

getTasks();