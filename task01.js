const prices = []; // Стиль / Trivial: Заменил var на const, так как ссылка на массив не меняется
let input = prompt('Введите цену товара (пусто — завершить):'); // Стиль / Trivial: Заменил var на let и кавычки на одинарные

while (input !== null && input.trim() !== '') { // Логика / Blocker: Добавлена проверка на null и пустую/пробельную строку, дабы убрать бесконечный цикл
    const price = Number(input.trim()); // Логика / Major: Переводим ввод в число, чтобы сумма считалась, а не склеивалась как строки

    if (Number.isFinite(price) && price > 0) { // Логика / Major: Проверка на нормальное положительное число, отсеиваем текст и отрицательные цены
        prices.push(price);
    } else {
        console.warn('Некорректная цена товара пропущена!'); // Логика / Minor: Предупреждение при вводе отрицательных цен или текста
    }

    input = prompt('Введите цену товара (пусто — завершить):');
}

if (prices.length === 0) { // Логика / Major: Добавлена проверка на пустую корзину, дабы не выводить undefined в максимуме
    console.log('Корзина пуста.');
} else {
    let total = 0; // Стиль / Trivial: Заменил var на let
    let maxPrice = prices[0];

    for (let i = 0; i < prices.length; i++) { // Логика / Blocker: Исправлено <= на <, дабы не выходить за границы массива (undefined -> NaN)
        total += prices[i];
        if (prices[i] > maxPrice) {
            maxPrice = prices[i];
        }
    }

    console.log('Товары: ' + prices.join('; ')); // Стиль / Trivial: Одинарные кавычки
    console.log(`Итого: ${total} руб., максимум: ${maxPrice} руб.`);
}