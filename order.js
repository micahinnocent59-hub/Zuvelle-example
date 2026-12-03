const form = document.querySelector('#orderForm');
const steps = [...document.querySelectorAll('.form-step')];
const progress = [...document.querySelectorAll('.progress span')];
let currentStep = 0;
const showStep = index => {
  currentStep = index;
  steps.forEach((step, i) => step.classList.toggle('active', i === index));
  progress.forEach((bar, i) => bar.classList.toggle('active', i <= index));
  window.scrollTo({top: 0, behavior: 'smooth'});
};
const validStep = () => [...steps[currentStep].querySelectorAll('input, select, textarea')].every(field => field.reportValidity());
document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => {
  if (!validStep()) return;
  if (currentStep === 1) buildReview();
  showStep(currentStep + 1);
}));
document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => showStep(currentStep - 1)));
const params = new URLSearchParams(location.search);
if (params.get('product')) document.querySelector('#product').value = params.get('product');
function buildReview(){
  const data = new FormData(form);
  const rows = [['Product',data.get('product')],['Quantity',data.get('quantity')],['Colour',data.get('colour')],['Inscription',data.get('inscription')||'None'],['Date needed',data.get('needed')||'Flexible'],['Delivery location',data.get('location')],['Customer',data.get('name')],['WhatsApp',data.get('phone')]];
  document.querySelector('#review').innerHTML = `<dl>${rows.map(([key,value])=>`<dt>${key}</dt><dd>${escapeText(value)}</dd>`).join('')}</dl>`;
}
function escapeText(value){const node=document.createElement('span');node.textContent=value;return node.innerHTML}
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const reference = `ZUV-${new Date().getFullYear()}-${String(Math.floor(Math.random()*9000)+1000)}`;
  sessionStorage.setItem('zuvelleReference', reference);
  sessionStorage.setItem('zuvelleProduct', document.querySelector('#product').value);
  location.href='confirmation.html';
});
