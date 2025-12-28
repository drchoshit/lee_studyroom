(function(){
  const input = document.getElementById('imageInput');
  const gallery = document.getElementById('gallery');
  const dropZone = document.getElementById('dropZone');
  const payBtn = document.getElementById('payBtn');

  function renderFiles(files){
    if(!files || files.length === 0) return;
    gallery.innerHTML = '';
    Array.from(files).forEach((file, idx) => {
      if(!file.type || !file.type.startsWith('image/')) return;

      const url = URL.createObjectURL(file);

      const item = document.createElement('div');
      item.className = 'gallery__item';

      const img = document.createElement('img');
      img.className = 'gallery__img';
      img.alt = '공간 사진 ' + (idx+1);
      img.src = url;

      const cap = document.createElement('div');
      cap.className = 'gallery__cap';
      cap.textContent = file.name;

      item.appendChild(img);
      item.appendChild(cap);
      gallery.appendChild(item);
    });
  }

  if(input){
    input.addEventListener('change', (e) => {
      renderFiles(e.target.files);
    });
  }

  // Drag & Drop
  if(dropZone){
    const prevent = (e) => { e.preventDefault(); e.stopPropagation(); };
    ['dragenter','dragover','dragleave','drop'].forEach(evt => {
      dropZone.addEventListener(evt, prevent);
    });

    dropZone.addEventListener('dragenter', () => dropZone.classList.add('is-dragover'));
    dropZone.addEventListener('dragover', () => dropZone.classList.add('is-dragover'));
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('is-dragover'));

    dropZone.addEventListener('drop', (e) => {
      dropZone.classList.remove('is-dragover');
      const dt = e.dataTransfer;
      if(dt && dt.files) renderFiles(dt.files);
    });
  }

  if(payBtn){
    payBtn.addEventListener('click', () => {
      alert('현재 오픈 준비 중입니다. 결제는 오픈 확정 후 진행됩니다.');
    });
  }
})();