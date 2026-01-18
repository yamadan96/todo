// グローバル変数
let todos = [];

// DOM要素の取得
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// LocalStorageからデータを読み込む
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
}

// LocalStorageにデータを保存する
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// TODOを追加する
function addTodo() {
    const text = todoInput.value.trim();

    // 空文字列の場合は追加しない
    if (text === '') {
        return;
    }

    // 新しいTODOオブジェクトを作成
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    // 配列に追加
    todos.push(newTodo);

    // LocalStorageに保存
    saveTodos();

    // 入力欄をクリア
    todoInput.value = '';

    // 再描画
    renderTodos();
}

// TODOの完了状態を切り替える
function toggleTodo(id) {
    // 該当するTODOを見つけて完了状態を反転
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    // LocalStorageに保存
    saveTodos();

    // 再描画
    renderTodos();
}

// TODOを削除する
function deleteTodo(id) {
    // 該当するTODOを配列から削除
    todos = todos.filter(todo => todo.id !== id);

    // LocalStorageに保存
    saveTodos();

    // 再描画
    renderTodos();
}

// TODOリストを描画する
function renderTodos() {
    // リストをクリア
    todoList.innerHTML = '';

    // TODOが0件の場合
    if (todos.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message';
        emptyMessage.textContent = 'TODOがありません。上のフォームから追加してください。';
        todoList.appendChild(emptyMessage);
        return;
    }

    // 各TODOをリストアイテムとして追加
    todos.forEach(todo => {
        // リストアイテムを作成
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) {
            li.classList.add('completed');
        }

        // チェックボックスを作成
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => toggleTodo(todo.id));

        // テキストを作成
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;

        // 削除ボタンを作成
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '削除';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        // リストアイテムに要素を追加
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        // リストに追加
        todoList.appendChild(li);
    });
}

// イベントリスナーの設定
addBtn.addEventListener('click', addTodo);

// Enterキーで追加
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 初期化：LocalStorageからデータを読み込んで描画
loadTodos();
renderTodos();
