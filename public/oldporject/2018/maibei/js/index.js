$(function() {
	$(".footr div").width(document.documentElement.clientWidth / 3 + "px");

	function adianji(dian) {
		var now = 1;
		dian.each(function(i) {
			dian.eq(i).children().eq(0).on("click", function() {
				if(now == 1) {
					now == 1
				} else {
					now--
				};
				dian.eq(i).children().eq(1).val([now])
			});
			dian.eq(i).children().eq(2).on("click", function() {
				now++;
				dian.eq(i).children().eq(1).val([now]);
			});
		});
	}
	adianji($(".z-jisu"));

	//alert($("js_kuai").children("js_mach").html()*$("js_chen").children("js_mach").val());

	var sun = 0;

	function js_yunxing() {

		$(".js_kuai").each(function(j, a) {

			function f_suanfa(sf) {
				var cheng = sf.children().children().children().children(".js_math");

				var shuang = sf.children().children().children().children(".js_shen");

				sun += parseInt(cheng.html() * shuang.val());

			}

			f_suanfa($(".js_kuai").eq(j))

		});

		$(".js_sum").html(sun);
	}

	js_yunxing();

	$(".js_btn").on("click", function() {
		sun=0;
		js_yunxing();
	});

	function dialog(str, url, time) {
		time = time ? time : 1500;
		$('body').append('<div class="dialog-msg"><span>' + str + '</span></div>');
		setTimeout(function() {
			$(".dialog-msg").remove();
			if(url) {
				location.href = url;
			}
		}, time);
	}

	var phone = $('.txt-phone'); //注册手机号
	var password = $('.txt-password'); //登录密码

	$('.btn-sign').click(function() {
		if(phone.val() == "") {
			dialog('请输入您的手机号码');
			return false;
		}
		if(!/^(13[0-9]|14[0-9]|15[0-9]|18[0-9]|17[0-9])\d{8}$/.test(phone.val())) {
			dialog('您输入的手机号码有误');
			return false;
		}

		if(password.val() == "") {
			dialog('请输入您的登录密码');
			return false;
		}
		if(password.val().length < 6 || password.val().length > 16) {
			dialog('您输入的登录密码长度有误');
			return false;
		}

		//提交表单
		//dialog('注册成功',"url"); //测试用，可以去掉
		//			 $.post(REG_FUNCTION2,{ 
		//				 user_mobile:phone.val(), 
		//				 vcode:vericode.val(),
		//				 password:password.val(),
		//				 parent_mobile:GetQueryString("params")
		//			 }, function(data){
		//				 if(data.status == 1){
		//					 dialog(data.msg,"http://www.erenepu.com/appdown/index.html",3000);
		//				 }else{
		//					 dialog(data.msg);
		//				 }
		//			 },"json");		

	});

});