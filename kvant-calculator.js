const area = document.getElementById('area');
const form = document.querySelector('#application form');
const note = document.getElementById('note');
const total = document.getElementById('total');
const tariffs = {'Косметический':8000,'Капитальный':18000,'Дизайнерский':27000};
const propertyFactors = {'Новостройка':1,'Вторичное жильё':1.2,'Загородный дом':1.15,'Коммерческая недвижимость':1.1};
function areaFactor(n) { return n < 25 ? 1.3 : n < 40 ? 1.2 : n < 60 ? 1.1 : 1; }
function estimate(n, property, repair) { return Math.round(n * tariffs[repair] * areaFactor(n) * propertyFactors[property]); }
let calculated = false;
const defaultNote = 'Точный расчёт — после уточнения деталей.';
function calculate(showErrors = false) {
  const n = area.valueAsNumber;
  const property = form.elements.property.value;
  const repair = form.elements.repair.value;
  if (!Number.isFinite(n) || !area.checkValidity() || n < 1) {
    total.textContent = '—'; note.textContent = showErrors ? 'Укажите площадь объекта.' : defaultNote;
    if (showErrors) { area.reportValidity(); area.focus(); } return;
  }
  if (!Object.hasOwn(propertyFactors, property) || !Object.hasOwn(tariffs, repair) || !form.elements.rooms.value) {
    total.textContent = '—'; note.textContent = showErrors ? 'Выберите тип недвижимости, количество комнат и тип ремонта.' : defaultNote; return;
  }
  const result = estimate(n, property, repair);
  total.textContent = result.toLocaleString('ru-RU') + ' ₽';
  note.textContent = 'Ориентировочная стоимость работ без материалов. Точная стоимость — после составления сметы.';
}
area.addEventListener('input', () => { form.elements.area.value = area.value; if (calculated) calculate(); });
document.querySelectorAll('[data-group]').forEach(group => group.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  form.elements[group.dataset.group].value = b.textContent.trim();
  if (calculated) calculate();
}));
document.getElementById('calculate').addEventListener('click', () => { calculated = true; calculate(true); });
