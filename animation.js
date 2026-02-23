var checkExist = setInterval(function() {
  var arrow = document.getElementById("image-EuMbMvToep");
  var card = document.querySelector(".ghl-slide-card");
  if (arrow && card) {
    clearInterval(checkExist);
    arrow.onclick = function() {
      card.classList.remove("show");
      void card.offsetWidth;
      card.classList.add("show");
    };
  }
}, 500);
