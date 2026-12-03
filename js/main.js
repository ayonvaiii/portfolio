/* =========================================================
   Kawser Ahamed Ayon — Portfolio scripts (jQuery)
   One script file shared by every page.
   ========================================================= */

$(function () {

  /* ---------- 1. Highlight the current page in the menu ---------- */
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).addClass("active").attr("aria-current", "page");
    }
  });

  /* ---------- 2. Mobile menu toggle ---------- */
  $(".nav-toggle").on("click", function () {
    var isOpen = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", isOpen).text(isOpen ? "Close" : "Menu");
  });

  /* ---------- 3. Footer year and back-to-top button ---------- */
  $("#year").text(new Date().getFullYear());

  $(window).on("scroll", function () {
    $(".to-top").toggle($(this).scrollTop() > 400);
  });
  $(".to-top").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  /* ---------- 4. Home page: the test-run log appears line by line ---------- */
  var $logLines = $("#run-log li");
  if ($logLines.length) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $logLines.each(function (i) {
      var $line = $(this);
      if (reduceMotion) {
        $line.addClass("shown");
      } else {
        setTimeout(function () { $line.addClass("shown"); }, 400 + i * 650);
      }
    });
  }

  /* ---------- 5. Projects page: load projects with Ajax ---------- */
  var $projectList = $("#project-list");

  // Backup copy, used only if the Ajax request fails
  // (for example when the page is opened straight from the file system).
  var backupProjects = [
    { title: "Personal portfolio website", type: "web", kind: "Web",
      description: "This five-page website, built with HTML, CSS, JavaScript and jQuery. Projects load with Ajax, and the contact form is validated in the browser.",
      tools: "HTML5, CSS3, JavaScript, jQuery, Ajax, GitHub Pages" }
  ];

  function showProjects(projects) {
    $projectList.empty();
    $.each(projects, function (i, p) {
      var $item = $("<li>", { "class": "project", "data-type": p.type });
      $item.append($("<p>", { "class": "kind", text: p.kind }));
      var $body = $("<div>");
      $body.append($("<h3>", { text: p.title }));
      $body.append($("<p>", { text: p.description }));
      $body.append($("<p>", { "class": "tools", text: "Tools: " + p.tools }));
      $item.append($body);
      $projectList.append($item);
    });
  }

  if ($projectList.length) {
    $.ajax({ url: "data/projects.json", dataType: "json" })
      .done(function (data) {
        showProjects(data);
      })
      .fail(function () {
        showProjects(backupProjects);
        $projectList.append(
          $("<li>", { "class": "status-note",
            text: "Showing a short list because the full project file could not load. Open this site through a web server (for example GitHub Pages) to see every project." })
        );
      });
  }

  /* ---------- 6. Projects page: filter buttons ---------- */
  $(".filter-bar button").on("click", function () {
    var filter = $(this).data("filter");
    $(".filter-bar button").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");

    $(".project").each(function () {
      var match = filter === "all" || $(this).data("type") === filter;
      $(this).toggle(match);
    });
  });

  /* ---------- 7. Contact page: live character counter ---------- */
  $("#message").attr("maxlength", 500).on("input", function () {
    $("#char-count").text($(this).val().length);
  });

  /* ---------- 8. Contact page: form validation ---------- */
  function setError($field, hasError) {
    $field.closest(".field").toggleClass("has-error", hasError);
    $field.attr("aria-invalid", hasError);
  }

  $("#contact-form").on("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    var $name = $("#name"), $email = $("#email"),
        $topic = $("#topic"), $message = $("#message");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var nameBad = $.trim($name.val()).length < 3;
    var emailBad = !emailPattern.test($.trim($email.val()));
    var topicBad = $topic.val() === "";
    var messageBad = $.trim($message.val()).length < 10;

    setError($name, nameBad);
    setError($email, emailBad);
    setError($topic, topicBad);
    setError($message, messageBad);

    if (nameBad || emailBad || topicBad || messageBad) {
      $("#form-result").hide();
      $(this).find(".has-error :input").first().trigger("focus");
      return;
    }

    // Collect the checked skills
    var skills = $("input[name='skills']:checked").map(function () {
      return $(this).val();
    }).get();

    var reply = $("input[name='reply']:checked").val();
    var summary = "Thanks, " + $.trim($name.val()) + ". Your message about \"" +
      $topic.find("option:selected").text() + "\" is ready. I will reply by " + reply +
      (skills.length ? ". Skills you picked: " + skills.join(", ") + "." : ".") +
      " (This demo site has no mail server yet, so the message is not emailed.)";

    $("#form-result").text(summary).slideDown(250);
    this.reset();
    $("#char-count").text(0);
  });

  // Clear error styles when the user clicks "Clear form"
  $("#contact-form").on("reset", function () {
    $(this).find(".field").removeClass("has-error");
    $("#char-count").text(0);
  });
});
