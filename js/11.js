'use strict';

/*
 * У Sunny Coffee клієнт обирає додатки до кави трьома кнопками: Milk, Sugar, Cinnamon.
 * Клік по кнопці вмикає додаток (підсвічує), повторний клік — вимикає.
 * 1. Оголоси один обробник, який через event.target перемикає клас "selected"
 *    на кнопці, де сталася подія.
 * 2. Знайди кнопки за класами .addon-milk, .addon-sugar і .addon-cinnamon.
 * 3. Додай кожній кнопці цей самий обробник на подію click.
 */

// Твій код тут

// const buttons = document.querySelectorAll(
//   '.addon-milk, .addon-sugar, .addon-cinnamon',
// );

// buttons.forEach((button) => {
//   button.addEventListener('click', (event) => {
//     event.target.classList.toggle('selected');
//   });
// });

//2-------------------------------------------

// const milkBtn = document.querySelector('.addon-milk');
// const sugarBtn = document.querySelector('.addon-sugar');
// const cinnamonBtn = document.querySelector('.addon-cinnamon');

// const btnToggle = (event) => {
//   event.target.classList.toggle('selected');
// };

// milkBtn.addEventListener('click', btnToggle);
// sugarBtn.addEventListener('click', btnToggle);
// cinnamonBtn.addEventListener('click', btnToggle);
