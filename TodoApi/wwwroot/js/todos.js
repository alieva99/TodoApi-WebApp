const todosUri = '/api/TodoItems';
let todos = [];

function getCategoryIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('categoryId');
    console.log("Extracted categoryId from URL:", categoryId);
    return categoryId;
}


function getTodosByCategory() {
    const categoryId = getCategoryIdFromURL();
    if (!categoryId) {
        console.error("❌ No categoryId found in URL. Unable to fetch to-dos.");
        return;
    }

    console.log("✅ Fetching to-dos for categoryId:", categoryId);

    fetch(`${todosUri}/byCategory/${categoryId}`)
        .then(response => response.json())
        .then(data => {
            console.log("📌 Received to-dos:", data);
            _displayItems(data);
        })
        .catch(error => console.error('❌ Unable to get to-dos:', error));
}


function addItem() {
    const categoryId = getCategoryIdFromURL(); // Получаем ID категории из URL
    if (!categoryId) {
        console.error("No categoryId found. Unable to add item.");
        return;
    }

    const addNameTextbox = document.getElementById('add-name');
    const item = {
        isComplete: false,
        name: addNameTextbox.value.trim(),
        categoryId: categoryId // Передаем правильный ID категории
    };

    fetch('/api/TodoItems', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(response => response.json())
        .then(() => {
            getTodosByCategory(categoryId); // Обновляем список дел
            addNameTextbox.value = '';
        })
        .catch(error => console.error('Unable to add item.', error));
}

function deleteItem(id) {
    console.log("🗑️ Deleting to-do item with ID:", id);

    fetch(`${todosUri}/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            getTodosByCategory(); // Обновляем список после удаления
        })
        .catch(error => console.error('❌ Unable to delete item.', error));
}

function displayEditForm(id) {
    const item = todos.find(item => item.id === id);

    document.getElementById('edit-name').value = item.name;
    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-isComplete').checked = item.isComplete;
    document.getElementById('editForm').style.display = 'block';
}

function updateItem() {
    const itemId = document.getElementById('edit-id').value;
    const categoryId = getCategoryIdFromURL(); // Сохраняем категорию

    if (!itemId || !categoryId) {
        console.error("❌ Missing itemId or categoryId.");
        return;
    }

    // Берем текущее состояние задачи
    const existingItem = todos.find(item => item.id == itemId);
    if (!existingItem) {
        console.error("❌ Todo item not found.");
        return;
    }

    const updatedItem = {
        id: parseInt(itemId, 10),
        name: document.getElementById('edit-name').value.trim(),
        isComplete: document.getElementById('edit-isComplete').checked, // Теперь можно менять
        categoryId: existingItem.categoryId // Оставляем категорию
    };

    fetch(`${todosUri}/${itemId}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedItem)
    })
        .then(() => {
            getTodosByCategory(categoryId); // Обновляем список
        })
        .catch(error => console.error('❌ Unable to update item.', error));

    closeInput();
}

function closeInput() {
    document.getElementById('editForm').style.display = 'none';
}

function _displayCount(itemCount) {
    const name = (itemCount === 1) ? 'to-do' : 'to-dos';

    // TODO
}

function _displayItems(data) {
    const tBody = document.getElementById('todos');
    tBody.innerHTML = '';

    //_displayCount(data.length);

    const button = document.createElement('button');

    data.forEach(item => {
        let isCompleteCheckbox = document.createElement('input');
        isCompleteCheckbox.type = 'checkbox';
        isCompleteCheckbox.disabled = true;
        isCompleteCheckbox.checked = item.isComplete;

        let editButton = button.cloneNode(false);
        editButton.innerText = 'Edit';
        editButton.setAttribute('onclick', 'displayEditForm(' + item.id + ')');

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Delete';
        deleteButton.setAttribute('onclick', 'deleteItem(' + item.id + ')');

        let tr = tBody.insertRow();

        let td1 = tr.insertCell(0);
        td1.appendChild(isCompleteCheckbox);

        let td2 = tr.insertCell(1);
        let textNode = document.createTextNode(item.name);
        td2.appendChild(textNode);

        let td3 = tr.insertCell(2);
        td3.appendChild(editButton);

        let td4 = tr.insertCell(3);
        td4.appendChild(deleteButton);
    });

    todos = data;
}

document.getElementById("category-id").innerText = getCategoryIdFromURL();

document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('back-to-categories');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = '/index.html';
        });
    }
});




