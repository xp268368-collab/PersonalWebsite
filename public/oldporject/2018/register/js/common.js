
function dialog(str,url,time){
    time = time ? time : 1500;
    $('body').append('<div class="dialog-msg"><span>'+str+'</span></div>');
    setTimeout(function(){
        $(".dialog-msg").remove();
        if(url){
           location.href= url; 
        }
    },time);    
}

function GetQueryString(name)
{
     var reg = new RegExp("(^|&)"+ name +"/([^&]*)(&|$)");
     var r = window.location.search.substr(1).match(reg);
     if(r!=null)return  unescape(r[2]); return null;
}



    var phone = $('.txt-phone');			//注册手机号
	var img_code = $('#img_code');			//图片验证码
    var vericode = $('.txt-vericode');     //手机验证码
    var password = $('.txt-password');		//登录密码
    var conpwd = $('.txt-conpwd');			//确认密码
	var shanew=true;
		
	$('#img_code').focus(function(){
		if(shanew){
			shax();
			shanew=false;
		}
		
		$('#valicode').css("display","block");	
	});
	
	$('#valicode').click(function(){
		$(this).attr("src", CODE_FUNCTION1 + '?' + Math.random());
	});
	
	function shax(){
	
		$('#valicode').attr("src", CODE_FUNCTION1 + '?' + Math.random());
	}
	
	$('#phone').focus(function(){
		var $this = $(this);	
		setTimeout(function(){
        $(window).scrollTop($this.offset().top-80);
    },200)
	});
	

	//获取手机验证码
    $("#get_vericode").on("click",function getPhone(){
		//
		
		$("#ts").css("height","50px");	
        if(phone.val()==""){
            dialog('请输入您的手机号码');
            return false;
        }
		if(!/^(13[0-9]|14[0-9]|15[0-9]|18[0-9]|17[0-9])\d{8}$/.test(phone.val())){
            dialog('手机号码填写有错误！');
            return false;
        }
		if(img_code.val()==""){
             $("#img_code").focus();
			 dialog('请输校验码');
			
            return false;
        }else{
				$.post(CODE_FUNCTION2,{"code":img_code.val()},
					function(result){
						if(result == 2){
							dialog('校验码错误！');
							return false;
						}else{
							 $.post(REG_FUNCTION1,{"user_mobile":phone.val()},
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
					},
			"json");
		}
	});
	
	
    $('.btn-register').click(function(){
        if(phone.val()==""){
            dialog('请输入您的手机号码');
            return false;
        }
		if(!/^(13[0-9]|14[0-9]|15[0-9]|18[0-9]|17[0-9])\d{8}$/.test(phone.val())){
			 dialog('您输入的手机号码有误');
            return false;
		}
		if(vericode.val()==""){
            dialog('请输入短信验证码');
            return false;
        }else{
			if(password.val()==""){
				dialog('请输入您的登录密码');
				return false;
			}
			if(password.val().length < 6 || password.val().length > 16){
				dialog('您输入的登录密码长度有误');
				return false;
			}
			if(password.val()!==conpwd.val()){
				dialog('两次输入的密码不一致');
				return false;
			}
			
			//提交表单
			//dialog('注册成功',"url"); //测试用，可以去掉
			 $.post(REG_FUNCTION2,{ 
				 user_mobile:phone.val(), 
				 vcode:vericode.val(),
				 password:password.val(),
				 parent_mobile:GetQueryString("params")
			 }, function(data){
				 if(data.status == 1){
					 dialog(data.msg,"http://a.app.qq.com/o/simple.jsp?pkgname=com.example.koudaibao",3000);
				 }else{
					 dialog(data.msg);
				 }
			 },"json");		
		}
		
	});
	
	
