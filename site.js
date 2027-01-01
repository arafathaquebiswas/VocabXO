(function () {
  var qs = [
    { w: 'brave', o: ['সাহসী', 'দুর্বল', 'ধীর', 'নীরব'] }, { w: 'ancient', o: ['প্রাচীন', 'নতুন', 'উজ্জ্বল', 'গোপন'] },
    { w: 'forgive', o: ['ক্ষমা করা', 'ভুলে যাওয়া', 'চুরি করা', 'শেখা'] }, { w: 'journey', o: ['যাত্রা', 'বাড়ি', 'খেলা', 'বন্ধু'] }], n = 0;
  var opts = document.getElementById('opts'), say = document.getElementById('say'), word = document.getElementById('q'), board = document.querySelector('.board'), cell = board.querySelector('.want');
  function ask() {
    var q = qs[n % qs.length]; word.textContent = q.w; opts.textContent = '';
    q.o.map(function (t, i) { return { t: t, i: i, r: Math.random() }; }).sort(function (a, b) { return a.r - b.r; }).forEach(function (c) {
      var b = document.createElement('button'); b.className = 'btn'; b.type = 'button'; b.textContent = c.t; b.dataset.i = c.i; b.onclick = function () { pick(b, c.i, q); }; opts.appendChild(b);
    });
  }
  function pick(b, i, q) {
    [].forEach.call(opts.children, function (x) { x.disabled = true; if (x.dataset.i === '0') x.classList.add('right'); });
    if (i === 0) { cell.className = 'x new'; board.classList.add('won'); say.textContent = 'Three in a row. You win!'; return; }
    b.classList.add('wrong'); say.textContent = q.w + ' = ' + q.o[0] + '. Try another word.'; n++; setTimeout(function () { say.textContent = ''; ask(); }, 2600);
  }
  ask();
  var frame = document.getElementById('frame'), full = document.getElementById('full');
  document.getElementById('start').onclick = function () { var f = document.createElement('iframe'); f.src = 'play/index.html'; f.title = 'VocabXO'; f.allow = 'fullscreen; autoplay'; frame.textContent = ''; frame.appendChild(f); f.focus(); full.hidden = !frame.requestFullscreen; };
  full.onclick = function () { frame.requestFullscreen(); };
})();
