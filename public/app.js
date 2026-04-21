const form = document.getElementById('generateForm');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');
const previewEl = document.getElementById('preview');
const downloadLink = document.getElementById('downloadLink');
const generateBtn = document.getElementById('generateBtn');

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? '#ff9ba8' : '#a9b2d4';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const imageInput = document.getElementById('imageInput');
  const modeSelect = document.getElementById('modeSelect');

  if (!imageInput.files[0]) {
    setStatus('Please select an image first.', true);
    return;
  }

  const formData = new FormData();
  formData.append('image', imageInput.files[0]);
  formData.append('mode', modeSelect.value);

  generateBtn.disabled = true;
  setStatus('Generating output...');
  resultEl.classList.add('hidden');
  previewEl.innerHTML = '';

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Generation failed');
    }

    if (data.type === 'image') {
      const img = document.createElement('img');
      img.src = data.outputUrl;
      img.alt = 'Generated output';
      previewEl.appendChild(img);
    } else {
      const video = document.createElement('video');
      video.src = data.outputUrl;
      video.controls = true;
      previewEl.appendChild(video);
    }

    downloadLink.href = data.downloadUrl;
    downloadLink.setAttribute('download', '');
    resultEl.classList.remove('hidden');
    setStatus(data.message);
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    generateBtn.disabled = false;
  }
});
