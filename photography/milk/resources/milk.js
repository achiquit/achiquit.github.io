// Source - https://stackoverflow.com/a/26697397
// Posted by myfunkyside, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-05, License - CC BY-SA 3.0
//modified by me

$(window).on("load",function() {
  $(window).scroll(function() {
    var windowTop = $(this).scrollTop() + $(this).innerHeight();
    $(".fade").each(function() {
      /* Check the location of each desired element */
      var objectBottom = $(this).offset().top + 300;
      
      /* If the element is completely within bounds of the window, fade it in */
      if (objectBottom < windowTop) { //object comes into view (scrolling down)
        if ($(this).css("opacity")==0) {$(this).fadeTo(500,1);}
      } else { //object goes out of view (scrolling up)
        if ($(this).css("opacity")==1) {$(this).fadeTo(500,0);}
      }
    });
  }).scroll(); //invoke scroll-handler on page-load
});