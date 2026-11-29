$(document).ready(function() {

  // Site menu: hamburger toggle on narrow screens --------------------------
  $(document).on("click", ".site-nav-toggle", function() {
    var open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", open ? "false" : "true");
    $("#siteNavLinks").stop(true, true).slideToggle(200);
  });

  // Highlight the current page in the menu once navbar.html has loaded
  var tries = 0;
  var markActive = setInterval(function() {
    var links = $("#siteNavLinks .nav-link");
    if (links.length || ++tries > 50) {
      clearInterval(markActive);
      var page = location.pathname.split("/").pop() || "index.html";
      links.each(function() {
        var href = $(this).attr("href");
        var target = href.indexOf("xwghua.github.io/") > -1 && !href.split("xwghua.github.io/")[1] ? "index.html" : href;
        if (target === page) { $(this).addClass("active").attr("aria-current", "page"); }
      });
    }
  }, 100);


  // Write the page footer
  $("#page-footer").load("footer.html", function() {

    $(document).tooltip({
      selector: '[data-toggle="tooltip"]'
    });

    console.log("Footer loaded.");
    // Add the current year to copyright
    const thisYear = new Date().getFullYear();
    $("#footer-year").text(thisYear);

  });

  // Scroll to top button ---------------------------------------------

  // write the button to the page
  window.onscroll = function() {

    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
      document.getElementById("back-to-top").style.display = "block";
    } else {
      document.getElementById("back-to-top").style.display = "none";
    }
  };


  // Scroll to top
  $('#back-to-top').on("click", function(event) {

    if (
      location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') &&
      location.hostname == this.hostname
    ) {
      // Figure out element to scroll to
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      // Does a scroll target exist?
      if (target.length) {
        // Only prevent default if animation is actually gonna happen
        event.preventDefault();
        $('html, body').animate({
          scrollTop: target.offset().top
        }, 300, function() {
          // Callback after animation
          // Must change focus!
          var $target = $(target);
          $target.focus();
          if ($target.is(":focus")) { // Checking if the target was focused
            return false;
          } else {
            $target.attr('tabindex', '-1'); // Adding tabindex for elements not focusable
            $target.focus(); // Set focus again
          }
        });
      }
    }
  });

  // Initally hide the read more div
  $("#read-more").css("display", "none");

  // Show more on click
  $("#badge-more").on("click", function() {

    // Show/hide the div
    $("#read-more").slideToggle();

    // Change the button
    if ($("#badge-more").text() == "More") {
      $("#badge-more").empty().append("Less");
    } else {
      $("#badge-more").empty().append("More");
    }

  });

  // Team Members: "Learn more" swaps the member grid for that member's details, and back --------
  $(document).on("click", ".member-toggle", function() {
    var id = $(this).data("member");
    var $detail = $("#detail-" + id);
    var opening = $detail.prop("hidden");

    $(".member-detail").prop("hidden", true);
    $(".member-toggle").attr("aria-expanded", "false").each(function() {
      $(this).find(".toggle-label").text($(this).data("closed-label"));
    });

    if (opening) {
      $("#member-grid").prop("hidden", true);
      $detail.prop("hidden", false);
      $('.member-toggle[data-member="' + id + '"]').attr("aria-expanded", "true").each(function() {
        $(this).find(".toggle-label").text($(this).data("open-label"));
      });
    } else {
      $("#member-grid").prop("hidden", false);
    }
  });

  // open all accordion panels for possible printing or close -----------
  $(".expander").on("click", function() {

    if ($(".expander").text() === "show all") {

      // Change the button text
      $(".expander").text("hide all");
      // show all accordions
      $("#wrapper details.accordion-item").prop("open", true);
      $("#teaching-section .btn").prev().find("i").addClass("fa-rotate-45");

    } else {
      // Change the button text
      $(".expander").text("show all");
      // hide all accordions
      $("#wrapper details.accordion-item").prop("open", false);
      $("#teaching-section .btn").prev().find("i").removeClass("fa-rotate-45");
    }
  });


});
// document ready
