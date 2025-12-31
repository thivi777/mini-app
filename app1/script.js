 
        const countEl = document.querySelector('#count');
        const incrementBtn = document.querySelector('#increment');
        const decrementBtn = document.querySelector('#decrement');
        const resetBtn = document.querySelector('#reset');
let count = 0;

        incrementBtn.addEventListener('click', () => {
            count++;
            countEl.innerText = count;
        });

        decrementBtn.addEventListener('click', () => {
            count--;
            countEl.innerText = count;
        });
        resetBtn.addEventListener('click', () => {
        count = 0;
        countEl.innerText = count;
    });
        // element.addEventListener('click',event, callbackfunction, options);