
$(document).ready(function () {

    // Home page welcome animation
    $(".hero h2").hide().fadeIn(1500);

    // Smooth scrolling
    $("a[href^='#']").on("click", function (event) {
        event.preventDefault();

        let target = $($(this).attr("href"));

        if (target.length) {
            $("html, body").animate({
                scrollTop: target.offset().top
            }, 800);
        }
    });

    // Highlight navigation link
    $("nav a").each(function () {
        if (this.href === window.location.href) {
            $(this).addClass("active");
        }
    });

    // Card hover effect
    $(".card").hover(
        function () {
            $(this).css("transform", "translateY(-5px)");
        },
        function () {
            $(this).css("transform", "translateY(0)");
        }
    );

    // Print resume or biodata
    $(".printBtn").click(function () {
        window.print();
    });

});
