let expression_field = document.querySelector('.input-field');
let history_field = document.querySelector('.history-list');
let clear_history_btn = document.querySelector('.clear-history');

let history = JSON.parse(localStorage.getItem('calc_hist')) || [];
renderHistory();
document.querySelector('.buttons').addEventListener('click', function (event) {
  if (!event.target.matches('button')) return;
  let value = event.target.textContent;
  if (event.target.classList.contains('btn-clear')) {
     expression_field.value = '';
    return;
  }
  if (event.target.classList.contains('btn-equal')) {
    calculate();
      return;
  }
  expression_field.value += value;
  })

  function calculate() {
    let expression = expression_field.value;
    if (expression.trim() === '') return;
    try {
      if (!/^[0-9+\-*/.()]+$/.test(expression)) {
        throw new Error('Invalid expression');
      }
      let result = eval(expression);

      let record = `${expression} = ${result}`;

      history.push(record);

      localStorage.setItem('calc_hist', JSON.stringify(history));
      renderHistory ();

      expression_field.value = result;
    } catch {
      expression_field.value = 'Ошибка';
      setTimeout(() => ( expression_field.value = ''), 1000);
    }
  }

  function renderHistory() {
    history_field.innerHTML = '';
    history.forEach((item) => {
      history_field.innerHTML += `<p>${item}<p>`;
    });
  }

  clear_history_btn.addEventListener('click', function () {
    history = [];
    localStorage.removeItem('calc_hist');
    renderHistory();
  });

  document.addEventListener('keydown', function (e) {
    if (/[0-9\-*/().]/.test(e.key)) {
expression_field.value += e.key;
    }

    if (e.key === 'Enter') calculate();

    if (e.key === 'Backspace') {
      expression_field.value = expression_field.value.slice(0, -1); 
    }

    if (e.key === 'Escape') {
      expression_field.value = '';
    }
  });

