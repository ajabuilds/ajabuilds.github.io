// 1) Figure placeholders: any <img data-ph="Title"> whose file is missing
//    is replaced by a labelled placeholder box showing the expected path.
//    Upload the image under that exact path and it appears automatically.
document.querySelectorAll('img[data-ph]').forEach(function (img) {
  function swap() {
    var cmp = img.closest('.compare');
    if (cmp) {               // slider: one combined placeholder for both images
      if (!cmp.isConnected) return;
      var paths = Array.prototype.map.call(cmp.querySelectorAll('img'),
        function (i) { return i.getAttribute('src'); }).join('<br>');
      var pb = document.createElement('div');
      pb.className = 'ph';
      pb.innerHTML = '<span class="ph-title">Comparison slider (experiment vs CFD): needs both images, same size</span>' +
                     '<span class="ph-path">' + paths + '</span>';
      cmp.replaceWith(pb);
      return;
    }
    var box = document.createElement('div');
    box.className = 'ph';
    var path = img.getAttribute('src');
    box.innerHTML =
      '<span class="ph-title">' + img.getAttribute('data-ph') + '</span>' +
      '<span class="ph-path">' + path + '</span>';
    img.replaceWith(box);
  }
  if (img.complete && img.naturalWidth === 0) swap();
  else img.addEventListener('error', swap);
});

// Videos: show a placeholder if the .mp4 is missing
document.querySelectorAll('video').forEach(function (v) {
  v.addEventListener('error', function () {
    var box = document.createElement('div');
    box.className = 'ph';
    box.innerHTML = '<span class="ph-title">Animation</span><span class="ph-path">' + v.getAttribute('src') + '</span>';
    v.replaceWith(box);
  });
});

// 2) Comparison sliders (experiment vs. synthetic schlieren)
document.querySelectorAll('.compare').forEach(function (c) {
  var range = c.querySelector('input[type=range]');
  var top = c.querySelector('.top');
  var div = c.querySelector('.divider');
  function update() {
    var v = range.value;
    top.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
    div.style.left = v + '%';
  }
  range.addEventListener('input', update);
  update();
});

// 3) Footer year
var y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
