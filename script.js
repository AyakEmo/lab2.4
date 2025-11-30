// Масиви даних для генерації
const firstNames = [
    "Тарас", "Олена", "Андрій", "Марія", "Іван", 
    "Надія", "Петро", "Оксана", "Сергій", "Юлія", 
    "Дмитро", "Світлана", "Богдан", "Катерина", "Василь", 
    "Тетяна", "Олег", "Ірина", "Максим", "Вікторія"
];

const lastNames = [
    "Шевченко", "Коваленко", "Бондаренко", "Бойко", "Ткаченко", 
    "Кравченко", "Козак", "Олійник", "Шевчук", "Поліщук", 
    "Лисенко", "Мельник", "Павленко", "Мороз", "Савченко", 
    "Руденко", "Захарченко", "Петренко", "Клименко", "Гончар"
];

const cities = [
    "Київ", "Львів", "Одеса", "Харків", "Дніпро", 
    "Запоріжжя", "Вінниця", "Полтава", "Чернігів", "Житомир", 
    "Суми", "Рівне", "Івано-Франківськ", "Тернопіль", "Луцьк", 
    "Ужгород", "Херсон", "Миколаїв", "Черкаси", "Хмельницький"
];

const dbUsers = [];

// Генеруємо 20 користувачів, беручи випадкові значення з масивів
for (let k = 0; k < 20; k++) {
    dbUsers.push({
        firstname: firstNames[Math.floor(Math.random() * firstNames.length)],
        lastname: lastNames[Math.floor(Math.random() * lastNames.length)],
        city: cities[Math.floor(Math.random() * cities.length)], // Додано місто
        score: Math.floor(Math.random() * 90) + 10
    });
}

// Функція fetchUsers
function fetchUsers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const mixed = [...dbUsers].sort(() => Math.random() - 0.5);
            resolve(mixed.slice(0, 10));
        }, 1000);
    });
}

// Функція getNewUsers
function getNewUsers() {
    return dbUsers.slice(0, 5);
}