import regs from './regions.js';
import {createTags, createDivLandmark} from './createTagsLandmark.js'; //импорт вставки тегов и div-ов с достопримечательностями

let regions = regs(); //импортируем массив объектов с регионами из модуля; скобки () - означают выдать результат работы функции, а не текст

let sidebar = document.querySelector('#sidebar');
let content = document.querySelector('#content'); // блок контента
content.style.minHeight = (window.innerHeight - 130 - 70) + 'px'; //чтобы footer был всегда внизу(130 и 70 высота header и content)

for (let i = 0; i < regions.length; i++) { // переберем регионы
    let ul = document.createElement('ul');
    ul.textContent = regions[i]['nameRegion']; //выведем название региона
    let cities = regions[i]['cities'];
    for (let i = 0; i < cities.length; i++) {
        let li = document.createElement('li');
         
        let a = document.createElement('a');
        a.innerHTML = cities[i]['nameCity'];
        a.setAttribute('href', ''); // добавляем атрибуты ссылке

        a.addEventListener('click', function(event) { // вешаем события на ссылки городов
            event.preventDefault(); // отменяем переход по ссылке
            event.stopImmediatePropagation(); //останавливаем всплытие события на ul-ку
            this.classList.add('active'); //добавляем класс active - выделенная ссылка
            let as = this.parentElement.parentElement.parentElement.querySelectorAll('a');
            for (let i = 0; i < as.length; i++) {
                if (as[i] != this) {
                    as[i].classList.remove('active'); //убираем подкласс 'active' в других ccылках (убираем выделение)
                }
            }
            swowSity(this.innerHTML); //вывод данных города
        });

        li.appendChild(a);
        ul.appendChild(li);
    }

    ul.addEventListener('click', function(event) { // вышаем события на ul-ки
        this.classList.toggle('active'); // класс для выделения открытой ul-ки
        let lis = this.querySelectorAll('li'); //подключились к li в ul
        for (let i = 0; i < lis.length; i++) {
           lis[i].classList.toggle('active'); // класс для скрытия/открывания тегов li
        }
    });

    sidebar.appendChild(ul);
}

function swowSity(nameSity) { // показ инфо о городе
    let content = document.querySelector('#content');
    content.innerHTML = ''; //обнулим данные контента
    for (let i = 0; i < regions.length; i++) { // переберем регионы
        let cities = regions[i]['cities'];
        for (let i = 0; i < cities.length; i++) { // переберем города в рамках региона
            if (cities[i]['nameCity'] == nameSity) { // выведем данные нужного города
                content.appendChild(createTags('h1', cities[i]['nameCity']));

                let divDescription = document.createElement('div');
                divDescription.appendChild(createTags('p', '<b>Население:</b> ' + cities[i]['populationSize'] + ' чел.'));
                divDescription.appendChild(createTags('p', '<b>Площадь:</b> ' + cities[i]['square'] + ' кв.км'));
                divDescription.appendChild(createTags('p', '<b>Дата освоения:</b> ' + cities[i]['dateOfFoundation'] + 'г.'));
                divDescription.appendChild(createTags('p', '<b>История города:</b> ' + cities[i]['history']));
                divDescription.appendChild(createTags('p', '<b>Достопримечательности:</b> '));
                divDescription.classList.add('divDescription');
                content.appendChild(divDescription);

                let containerLandmark = document.createElement('div');
                containerLandmark.classList.add('containerLandmark');
                let landmarks = cities[i]['landmarks']; //массив объектов с достопримечательностями
                for (let i = 0; i < landmarks.length; i++) {
                    containerLandmark.appendChild(createDivLandmark(landmarks[i]['photoLandmark'],landmarks[i]['nameLandmark']));
                }
                content.appendChild(containerLandmark);
            }
        }
    }
}