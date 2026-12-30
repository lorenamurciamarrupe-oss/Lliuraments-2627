$(document).ready(function(){
  $("#btn-mode").click(function(){
    $("body").toggleClass("dark-mode");

    if ($("body").hasClass("dark-mode")) {
      $("#btn-mode").text("Mode clar");
    } else {
      $("#btn-mode").text("Mode fosc");
    }
  });
});
