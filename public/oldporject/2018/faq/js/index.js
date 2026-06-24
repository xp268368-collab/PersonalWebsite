$(function() {

	$(".outside").each(function() {
			
		var now=true;
			
		$(this).on("click", function() {
			
			$(".inside").hide();
			$(".icon").css("background-image", "url(img/right.png)" );
				
			if(now) {
				$(this).find(".inside").show();
				$(this).find(".icon").css("background-image", "url(img/down.png)");
			
				now = false;
			} else {
				$(this).find(".inside").hide();
				$(this).find(".icon").css("background-image", "url(img/right.png)" );
			
				now = true;
			}

		});

	});
});