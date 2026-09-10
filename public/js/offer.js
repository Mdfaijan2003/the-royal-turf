(function () {
  var section = document.getElementById("turf-offer-section");
  if (!section) return;

  var startDate = new Date(section.dataset.offerStart + "T00:00:00");
  var endDate = new Date(section.dataset.offerEnd + "T23:59:59");

  var now = new Date();
  if (now < startDate || now > endDate) {
    section.closest(".offer-wrap").remove();
    return;
  }

  var closeBtn = document.getElementById("offerClose");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      section.closest(".offer-wrap").style.display = "none";
      try {
        sessionStorage.setItem("turfOfferDismissed", section.dataset.offerEnd);
      } catch (e) {}
    });
  }

  try {
    if (
      sessionStorage.getItem("turfOfferDismissed") === section.dataset.offerEnd
    ) {
      section.closest(".offer-wrap").style.display = "none";
    }
  } catch (e) {}
})();
