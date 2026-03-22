// Phone number validate
const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const regExp = /^\+996 [25796]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.textContent = 'OK, GOOD!';
        phoneResult.style.color = 'green';
    }else {
        phoneResult.textContent = 'NO, ERROR X(';
        phoneResult.style.color = 'red';
        }
}

// TAB CONTENT
const tabContentBlocks = document.querySelectorAll('.tab_content_block');
const tabContentitems = document.querySelectorAll('.tab_content_item');
const tabContentItemsParent = document.querySelector('.tab_content_items');

const hideTabContent = () => {
    tabContentBlocks.forEach(block => {
        block.style.display = 'none';
    })
    tabContentitems.forEach(tabItem => {
        tabItem.classList.remove('tab_content_item_active');
    })
}

const showTabContent = (i = 0) => {
    tabContentBlocks[i].style.display = 'block'
    tabContentitems[i].classList.add('tab_content_item_active')
}

hideTabContent()
showTabContent(0)

let currentTab = 0;

const autoSwitchTab = () => {
    currentTab = (currentTab + 1) % tabContentBlocks.length;
    hideTabContent();
    showTabContent(currentTab);
};

setInterval(autoSwitchTab, 3000);

tabContentItemsParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabContentitems.forEach((tabItem, tabIndex) => {
            if (event.target === tabItem) {
                currentTab = tabIndex;
                hideTabContent()
                showTabContent(tabIndex)
            }
        })

    }
}

// CONVENTER

const somInput = document.querySelector('#som')
const usdInput = document.querySelector('#usd')
const eurInput = document.querySelector('#eur')

const converter = (element, targetElement1, targetElement2) => {
    element.oninput = () => {
        const request = new XMLHttpRequest()
        request.open('GET', '../data/conventer.json')
        request.setRequestHeader('Content-type', 'application/json')
        request.send()

        request.onload = () => {
            const data = JSON.parse(request.response)

            if (element.value === '') {
                targetElement1.value = ''
                targetElement2.value = ''
                return
            }

            if (element.id === 'som'){
                targetElement1.value = (element.value / data.usd).toFixed(2)
                targetElement2.value = (element.value / data.eur).toFixed(2)

            }

            if (element.id === 'usd'){
                targetElement1.value = (element.value * data.usd).toFixed(2)
                targetElement2.value = (element.value * data.usd / data.eur).toFixed(2)
                
            }

            if (element.id === 'eur'){
                targetElement1.value = (element.value * data.eur).toFixed(2)
                targetElement2.value = (element.value * data.eur / data.usd).toFixed(2)
                
            }

        }
    }
}
converter(somInput, usdInput, eurInput)
converter(usdInput, somInput, eurInput)
converter(eurInput, somInput, usdInput)

// CONVENTER 

// const cardBlock = document.querySelector('.card')
// const btnNext = document.querySelector('#btn-next')
// const btnPrev = document.querySelector('#btn-prev')
// let cardId = 0

// btnNext.onclick = () => {
//     cardId++
//    fetch(`https://jsonplaceholder.typicode.com/todos/${cardId}`)
//         .then((response) => response.json())
//         .then((data)=> {
//             const {id, title, completed} = data
//             const color = completed ? 'green' : 'red'
//             const text = completed ? 'completed' : 'todo'
            
//             cardBlock.innerHTML = `
//             <p>${title}</p>
//             <p style ="color : ${color}">
//             ${text}
//             </p>
//             <span>${id}</span>
//             `
//         })
// }

const cardBlock = document.querySelector('.card')
const btnNext = document.querySelector('#btn-next')
const btnPrev = document.querySelector('#btn-prev')

let cardId = 1
const MAX = 200

const fetchCard = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
        .then((response) => response.json())
        .then((data) => {
            const { id, title, completed } = data

            const color = completed ? 'green' : 'red'
            const text = completed ? 'completed' : 'todo'

            cardBlock.innerHTML = `
                <p>${title}</p>
                <p style="color: ${color}">
                    ${text}
                </p>
                <span>${id}</span>
            `
        })
}

fetchCard(cardId)
btnNext.onclick = () => {
    cardId++
    if (cardId > MAX) cardId = 1
    fetchCard(cardId)
}
btnPrev.onclick = () => {
    cardId--
    if (cardId < 1) cardId = MAX
    fetchCard(cardId)
}

// GET POST
fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
    })
    .catch((error) => {
        console.error('Ошибка:', error)
    })
