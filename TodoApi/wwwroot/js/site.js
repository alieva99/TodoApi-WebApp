const uri = '/api/Categories';
let categories = [];
const todosUri = '/api/TodoItems';
let selectedCategoryId = null;

function getCategories() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayCategories(data))
        .catch(error => console.error('Unable to get categories.', error));
}

function addCategory() {
    const addNameTextbox = document.getElementById('add-name');

    const item = {
        name: addNameTextbox.value.trim()
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(response => response.json())
        .then(() => {
            getCategories();
            addNameTextbox.value = '';
        })
        .catch(error => console.error('Unable to add category.', error));
}

function deleteCategory(id) {
    fetch(`/api/Categories/${id}`, {
        method: 'DELETE'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to delete category.');
            }
            return response.text();
        })
        .then(() => getCategories()) // Обновляем список после удаления
        .catch(error => console.error('Unable to delete category.', error));
}

function displayEditForm(id) {
    const item = categories.find(item => item.id === id);

    document.getElementById('edit-name').value = item.name;
    document.getElementById('edit-id').value = item.id;
    document.getElementById('editForm').style.display = 'block';
}

function updateCategory() {
    const itemId = document.getElementById('edit-id').value;
    const item = {
        id: parseInt(itemId, 10),
        name: document.getElementById('edit-name').value.trim()
    };

    fetch(`/api/Categories/${itemId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(() => getCategories())
        .catch(error => console.error('Unable to update category.', error));

    closeInput();

    return false;
}

function closeInput() {
    document.getElementById('editForm').style.display = 'none';
}

function _displayCount(itemCount) {
    const name = (itemCount === 1) ? 'category' : 'categories';

    // TODO
}

function _displayCategories(data) {
    const tBody = document.getElementById('categories');
    tBody.innerHTML = '';

    data.forEach(item => {
        let tr = tBody.insertRow();

        let tdName = tr.insertCell(0);
        tdName.textContent = item.name;

        let tdViewTodos = tr.insertCell(1);
        let viewButton = document.createElement('button');
        viewButton.innerText = 'View To-Dos';
        viewButton.onclick = () => goToTodos(item.id);
        tdViewTodos.appendChild(viewButton);

        let tdEdit = tr.insertCell(2);
        let editButton = document.createElement('button');
        editButton.innerText = 'Edit';
        editButton.onclick = () => displayEditForm(item.id);
        tdEdit.appendChild(editButton);

        let tdDelete = tr.insertCell(3);
        let deleteButton = document.createElement('button');
        deleteButton.innerText = 'Delete';
        deleteButton.onclick = () => deleteCategory(item.id);
        tdDelete.appendChild(deleteButton);

        tr.appendChild(tdName);
        tr.appendChild(tdViewTodos);
        tr.appendChild(tdEdit);
        tr.appendChild(tdDelete);
        tBody.appendChild(tr);
    });

    categories = data;
}

function goToTodos(categoryId) {
    if (!categoryId) {
        console.error("categoryId is missing!");
        return;
    }
    console.log("Redirecting to todos.html with categoryId:", categoryId);
    window.location.href = `todos.html?categoryId=${categoryId}`;
}



