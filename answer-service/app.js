const form = document.getElementById('reader');
const button = document.getElementById('submit');
const status = document.getElementById('status');
const results = document.getElementById('results');
const output = document.getElementById('output');

form.addEventListener('submit', async event => {
  event.preventDefault();
  button.disabled = true;
  results.hidden = true;
  output.textContent = '';
  status.textContent = 'Reading validation data…';
  try {
    const response = await fetch('/api/answers/learnosity', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:document.getElementById('activity').value,
    });
    const data = await response.json();
    if (!response.ok || data.error) throw new Error(data.message || 'Could not read this response.');
    status.textContent = `${data.summary.answered} answered · ${data.summary.unresolved} unresolved · ${data.summary.questions} questions`;
    output.textContent = JSON.stringify(data, null, 2);
    results.hidden = false;
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});
