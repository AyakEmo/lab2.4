function init() {
    const root = document.getElementById('main');

    const headerEl = document.createElement('header');
    
    // Переклав назви кнопок
    const menuItems = ['Рейтинг', 'Новини', 'Контакти', 'Про нас'];
    menuItems.forEach(name => {
        const btn = document.createElement('button');
        btn.innerText = name;
        btn.onclick = () => {
            const title = document.querySelector('#content h2');
            if (title) title.innerText = name;
        };
        headerEl.appendChild(btn);
    });

    const mainContainer = document.createElement('div');
    mainContainer.id = 'main-wrapper';

    const leftBox = document.createElement('div');
    leftBox.id = 'leftPanel';
    
    const centerBox = document.createElement('div');
    centerBox.id = 'content';
    
    const rightBox = document.createElement('div');
    rightBox.id = 'rightPanel';

    [leftBox, centerBox, rightBox].forEach(box => {
        const loader = document.createElement('div');
        loader.className = 'loader';
        box.appendChild(loader);
    });

    mainContainer.append(leftBox, centerBox, rightBox);

    const footerEl = document.createElement('footer');
    
    const activeStats = document.createElement('div');
    activeStats.innerHTML = `<strong>Активні користувачі:</strong> ${Math.floor(Math.random() * 1000)}`;
    
    const newStats = document.createElement('div');
    const newOnes = getNewUsers(); 
    // Відображаємо тільки прізвища для компактності
    const namesList = newOnes.map(u => u.lastname).join(', ');
    newStats.innerHTML = `<strong>Нові (останні 5):</strong> ${namesList}`;

    footerEl.append(activeStats, newStats);

    root.append(headerEl, mainContainer, footerEl);

    setTimeout(() => {
        centerBox.innerHTML = ''; 
        const h2 = document.createElement('h2');
        h2.innerText = 'Рейтинг';
        
        const statusText = document.createElement('p');
        statusText.innerText = 'Немає даних';
        
        const loadBtn = document.createElement('button');
        loadBtn.innerText = 'Завантажити';
        loadBtn.onclick = loadUsersHandler;

        centerBox.append(h2, statusText, loadBtn);

        leftBox.innerHTML = '';
        const inputSearch = document.createElement('input');
        inputSearch.placeholder = 'Пошук...';
        inputSearch.style.padding = '8px';
        
        const btnSearch = document.createElement('button');
        btnSearch.innerText = 'Знайти';
        btnSearch.onclick = () => {
            const term = inputSearch.value.toLowerCase();
            const rows = document.querySelectorAll('tbody tr');
            rows.forEach(r => {
                r.classList.remove('found');
                // Шукаємо в усьому рядку (ім'я, прізвище або місто)
                if (term && r.innerText.toLowerCase().includes(term)) {
                    r.classList.add('found');
                }
            });
        };
        leftBox.append(inputSearch, btnSearch);

        rightBox.innerHTML = '';
        const scoreInfo = document.createElement('div');
        scoreInfo.id = 'score-display';
        scoreInfo.innerText = 'Загальний бал: 0';
        
        const editLabel = document.createElement('label');
        editLabel.style.marginTop = '20px';
        const editCheck = document.createElement('input');
        editCheck.type = 'checkbox';
        editCheck.id = 'mode-switch';
        editCheck.onchange = buildUserTable; 
        
        editLabel.append(editCheck, document.createTextNode(' Редагувати'));
        rightBox.append(scoreInfo, editLabel);

    }, 1000);
}

function loadUsersHandler() {
    fetchUsers().then(data => {
        loadedUsers = data; 
        buildUserTable();
        calcTotalScore();
    });
}

function buildUserTable() {
    const container = document.getElementById('content');
    const isEditMode = document.getElementById('mode-switch')?.checked;

    const currentHeader = container.querySelector('h2');
    container.innerHTML = ''; 
    if(currentHeader) container.appendChild(currentHeader);

    const refreshBtn = document.createElement('button');
    refreshBtn.innerText = 'Оновити список';
    refreshBtn.onclick = loadUsersHandler;
    container.appendChild(refreshBtn);

    const tbl = document.createElement('table');
    const tHead = document.createElement('thead');
    const rowHead = document.createElement('tr');

    // Оновлені заголовки з Містом
    const headers = ['Ім\'я', 'Прізвище', 'Місто', 'Бали'];
    
    headers.forEach((text, idx) => {
        const th = document.createElement('th');
        th.innerText = text;
        // Сортування по Прізвищу (індекс 1)
        if (idx === 1) {
            th.onclick = () => {
                loadedUsers.sort((a, b) => a.lastname.localeCompare(b.lastname));
                buildUserTable();
            };
            th.title = "Натисніть для сортування";
            th.style.cursor = "pointer";
            th.style.textDecoration = "underline";
        }
        rowHead.appendChild(th);
    });

    if (isEditMode) {
        const thDel = document.createElement('th');
        thDel.innerText = 'Дія';
        rowHead.appendChild(thDel);
    }

    tHead.appendChild(rowHead);
    
    const tBody = document.createElement('tbody');
    
    loadedUsers.forEach((u, index) => {
        const tr = document.createElement('tr');
        
        const tdName = document.createElement('td'); 
        tdName.innerText = u.firstname;
        
        const tdLast = document.createElement('td'); 
        tdLast.innerText = u.lastname;

        // Нова комірка для Міста
        const tdCity = document.createElement('td');
        tdCity.innerText = u.city;
        
        const tdScore = document.createElement('td'); 
        tdScore.innerText = u.score;

        tr.append(tdName, tdLast, tdCity, tdScore);

        if (isEditMode) {
            const tdAct = document.createElement('td');
            const btnDel = document.createElement('button');
            btnDel.innerText = 'X';
            btnDel.className = 'del-btn';
            btnDel.onclick = () => {
                loadedUsers.splice(index, 1);
                buildUserTable(); 
                calcTotalScore(); 
            };
            tdAct.appendChild(btnDel);
            tr.appendChild(tdAct);
        }

        tBody.appendChild(tr);
    });

    tbl.append(tHead, tBody);
    container.appendChild(tbl);
}

function calcTotalScore() {
    const display = document.getElementById('score-display');
    if (display) {
        const total = loadedUsers.reduce((sum, u) => sum + u.score, 0);
        display.innerText = `Загальний бал: ${total}`;
    }
}

window.onload = init;