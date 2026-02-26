document.addEventListener('DOMContentLoaded', () => {
    const numDiceInput = document.getElementById('num-dice');
    const rollBtn = document.getElementById('roll-btn');
    const diceText = document.getElementById('dice-text');
    const diceIcons = document.getElementById('dice-icons');

    const dotPositions = {
        1: ['mc'],
        2: ['tl', 'br'],
        3: ['tl', 'mc', 'br'],
        4: ['tl', 'tr', 'bl', 'br'],
        5: ['tl', 'tr', 'mc', 'bl', 'br'],
        6: ['tl', 'tr', 'ml', 'mr', 'bl', 'br']
    };

    const getDiceHTML = (val) => {
        const pos = dotPositions[val];
        let html = '';
        for (const p of pos) {
            html += `<div class="dot" style="grid-area: ${p};"></div>`;
        }
        return html;
    };

    const renderDice = (values) => {
        diceIcons.innerHTML = '';
        values.forEach(val => {
            const diceDiv = document.createElement('div');
            diceDiv.classList.add('dice');
            diceDiv.innerHTML = getDiceHTML(val);
            diceIcons.appendChild(diceDiv);
        });
        diceText.textContent = `dice: ${values.join(', ')}`;
    };

    const rollDice = () => {
        const numDice = parseInt(numDiceInput.value, 10);
        if (isNaN(numDice) || numDice < 1) return;

        let values = [];
        for (let i = 0; i < numDice; i++) {
            values.push(Math.floor(Math.random() * 6) + 1);
        }
        renderDice(values);
    };

    rollBtn.addEventListener('click', rollDice);

    // Render initial state to match image
    renderDice([3, 1, 2, 5, 3]);
});
