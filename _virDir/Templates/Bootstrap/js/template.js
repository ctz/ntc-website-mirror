(function($) {
    "use strict"; // Start of use strict

    // Initialize and Configure Scroll Reveal Animation
    window.sr = ScrollReveal();
    sr.reveal('.sr-move-in', {
        duration: 700,
        scale: 0.1,
        distance: '0px'
    });
    sr.reveal('.sr-appear', {
        duration: 700,
        delay: 200
    });

})(jQuery);

$(document).ready(function(){
    	$('.dropdown-submenu > a').submenupicker();
    });
   // End of use strict
