const urls = []; // Стиль / Trivial: Заменил var на const и добавил точку с запятой

while (true) {
    const page = prompt('Введите URL страницы:'); // Стиль / Trivial: Заменил var на const и исправил текст запроса на корректный

    if (page === null || page.trim() === '') { // Логика / Blocker: Добавлена проверка на null и пробельные строки, дабы трекер не уходил в бесконечный цикл при отмене
        break;
    }

    const cleanPage = page.trim();
    if (urls[urls.length - 1] !== cleanPage) { // Стиль / Trivial: Заменил != на строгое неравенство !==
        urls.push(cleanPage); // Оптимизация / Minor: Заменил запись по индексу urls[urls.length] на читаемый метод push
    }
}

const reversedUrls = [...urls].reverse(); // Логика / Major: Скопировал массив через [...urls] перед reverse(), дабы не мутировать исходный список urls

for (let i = 0; i < reversedUrls.length; i++) { // Логика / Major: Заменил вывод через спред (...rev) в одну строку на построчный вывод в консоль
    console.log(reversedUrls[i]);
}