const firstGuest = prompt('Введите гостя 1:'); // Стиль / Trivial: Переименовал a, b, c в осмысленные имена в camelCase и заменил let на const
const secondGuest = prompt('Введите гостя 2:');
const thirdGuest = prompt('Введите гостя 3:');

// Логика / Major: Убрал блокировку всего списка при нажатии «Отмена», значение null должно сохраняться как есть
const guests = [firstGuest, secondGuest, thirdGuest]; // Стиль / Trivial: Заменил var на const и расставил точки с запятой

guests.splice(1, 1); // Оптимизация / Minor: Заменил ручной сдвиг и обрезку length на стандартный метод splice

const sortedGuests = [...guests].sort((a, b) => { // Логика / Blocker: Скопировал массив через [...guests], дабы sort() не мутировал исходный порядок гостей, и добавил безопасное сравнение с учетом null
    if (a === b) {
        return 0;
    }
    if (a === null) {
        return 1;
    }
    if (b === null) {
        return -1;
    }
    return a.localeCompare(b);
});

let isOrderSame = true; // Логика / Major: Заменил сравнение ссылок (guests === sortedGuests) на поэлементную проверку содержимого
for (let i = 0; i < guests.length; i++) {
    if (guests[i] !== sortedGuests[i]) {
        isOrderSame = false;
        break;
    }
}

if (isOrderSame) {
    console.log('Порядок не изменился'); // Стиль / Trivial: Одинарные кавычки
}

console.log('Исходный порядок:', guests[0], guests[1]);
console.log('По алфавиту:', sortedGuests[0], sortedGuests[1]);