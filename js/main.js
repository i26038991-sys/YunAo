(function () {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  var bannerBox = document.getElementById('bannerBox');
  var indicator = document.getElementById('indicator');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');

  if (bannerBox && indicator && prevBtn && nextBtn) {
    var dots = indicator.getElementsByClassName('dot');
    var index = 0;
    var total = dots.length;
    var timer = null;
    var currentWidth = 0;

    function updateWidth() {
      var container = bannerBox.parentElement;
      var w = container.offsetWidth;
      bannerBox.style.width = w * total + 'px';
      var imgs = bannerBox.getElementsByTagName('img');
      for (var i = 0; i < imgs.length; i++) {
        imgs[i].style.width = w + 'px';
      }
      bannerBox.style.marginLeft = -w * index + 'px';
      currentWidth = w;
    }

    updateWidth();
    window.addEventListener('resize', updateWidth);

    function goToSlide(i) {
      index = i;
      bannerBox.style.marginLeft = -currentWidth * index + 'px';
      for (var j = 0; j < dots.length; j++) {
        dots[j].className = 'dot';
      }
      dots[index].className = 'dot active';
    }

    function autoPlay() {
      timer = setInterval(function () {
        index++;
        if (index >= total) index = 0;
        goToSlide(index);
      }, 3500);
    }

    function resetTimer() {
      clearInterval(timer);
      autoPlay();
    }

    nextBtn.addEventListener('click', function () {
      index++;
      if (index >= total) index = 0;
      goToSlide(index);
      resetTimer();
    });

    prevBtn.addEventListener('click', function () {
      index--;
      if (index < 0) index = total - 1;
      goToSlide(index);
      resetTimer();
    });

    for (var i = 0; i < dots.length; i++) {
      (function (idx) {
        dots[idx].addEventListener('click', function () {
          goToSlide(idx);
          resetTimer();
        });
      })(i);
    }

    autoPlay();
  }

  var accHeaders = document.querySelectorAll('.accordion-header');
  for (var i = 0; i < accHeaders.length; i++) {
    accHeaders[i].addEventListener('click', function () {
      var item = this.parentElement;
      var content = item.querySelector('.accordion-content');
      var isActive = item.classList.contains('active');

      var allItems = document.querySelectorAll('.accordion-item');
      for (var j = 0; j < allItems.length; j++) {
        allItems[j].classList.remove('active');
        allItems[j].querySelector('.accordion-content').style.maxHeight = '0';
      }

      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  }
})();
