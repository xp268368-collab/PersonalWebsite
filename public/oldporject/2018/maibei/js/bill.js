$(function() {
	





	
		$(".js_kuai").each(function(j, a) {

			function f_suanfa(sf) {
				var cheng = sf.children().children().children().children(".js_math");

				var shuang = sf.children().children().children().children().children(".js_shen");

	
		
					
					$(".js_sum").eq(j).html(parseInt(cheng.html() * shuang.html()));
			}

			f_suanfa($(".js_kuai").eq(j))

		});

		

	

});