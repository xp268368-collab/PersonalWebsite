$(function() {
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
	var img_code = $('#img_code'); //图片验证码
	var password = $('.txt-password'); //登录密码
	var conpwd = $('.txt-conpwd'); //确认密码
	var vericode = $('.txt-vericode'); //手机验证码
	var invite_code = $('#invite_code'); //邀请码（手机号）

	//获取手机验证码
	$("#get_vericode").on("click", function getPhone() {
		if(phone.val() == "") {
			dialog('请输入您的手机号码');
			return false;
		}
		if(!/^(13[0-9]|14[0-9]|15[0-9]|18[0-9]|17[0-9])\d{8}$/.test(phone.val())) {
			dialog('手机号码填写有错误！');
			return false;
		} else {
			 $.post('/shopping.php/index/getValidCode',{"user_mobile":phone.val()},
					function(data){ 
					 	if(data.status=="1"){
							dialog(data.msg);
							var o=$("#get_vericode"); 
							var wait=60;
							var timeID=setInterval(function(){
								if(wait==0){
									clearInterval(timeID);
									o.html("重新获取"); 
									o.removeClass('get_verty_btn_dis');
									o.bind("click",getPhone);
								}else{
									o.html(wait+"秒后重新发送"); 
									wait--;
									o.addClass('get_verty_btn_dis');
									o.unbind();
								}
							},1000);
						}else{
							dialog(data.msg);
						}
					},
				"json");
		}
	});
	// 注册账号
	$("#btn-register").click(function() {
		if(phone.val() == "") {
			dialog('请输入您的手机号码');
			return false;
		}
		if(!/^(13[0-9]|14[0-9]|15[0-9]|18[0-9]|17[0-9])\d{8}$/.test(phone.val())) {
			dialog('您输入的手机号码有误');
			return false;
		}
		if(vericode.val() == "") {
			dialog('请输入您的验证码');
			return false;
		}
		if(password.val() == "") {
			dialog('请输入您的密码');
			return false;
		}
		if(password.val().length < 6 || password.val().length > 16) {
			dialog('您输入的密码长度有误');
			return false;
		}
		if(password.val() !== conpwd.val()) {
			dialog('两次输入的密码不一致');
			return false;
		}
		if(invite_code.val() == "") {
			//dialog('请输入邀请码');
			//return false;
		}
        $('#reg_form').submit();
	});
});