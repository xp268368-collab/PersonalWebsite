function openration(){
/**
 * Created by v_lilinlin on 2015/10/15.
 */
/**
 * Created by v_lilinlin on 2015/10/15.
 */
(function (global, factory) {
	
    if (typeof define === 'function' && define.amd) {
        define(function () {
            return factory(global, global.document);
        });
    } else if (typeof module !== 'undefined' && module.exports) {
        module.exports = factory(global, global.document);
    } else {
        global.Shake = factory(global, global.document);
    }
}(typeof window !== 'undefined' ? window : this, function (window, document) {

    'use strict';

    function Shake(options) {
        //feature detect
        this.hasDeviceMotion = 'ondevicemotion' in window;

        this.options = {
            threshold: 15, //default velocity threshold for shake to register
            timeout: 1000 //default interval between events
        };

        if (typeof options === 'object') {
            for (var i in options) {
                if (options.hasOwnProperty(i)) {
                    this.options[i] = options[i];
                }
            }
        }

        //use date to prevent multiple shakes firing
        this.lastTime = new Date();

        //accelerometer values
        this.lastX = null;
        this.lastY = null;
        this.lastZ = null;

        //create custom event
        if (typeof document.CustomEvent === 'function') {
            this.event = new document.CustomEvent('shake', {
                bubbles: true,
                cancelable: true,
                detail: {strength: 0}
            });
        } else if (typeof document.createEvent === 'function') {
            this.event = document.createEvent('Event');
            //for devices support initCustomEvent
            if (typeof this.event.initCustomEvent === 'function') {
                this.event.initCustomEvent('shake',
                    true,
                    true,
                    {strength: 0}
                );
            } else {
                //for devices which don't support CustomEvent at all
                this.event.initEvent('shake', true, true);
                this.event.detail = {strength: 0};
            }
        } else {
            return false;
        }
    }

    //reset timer values
    Shake.prototype.reset = function () {
        this.lastTime = new Date();
        this.lastX = null;
        this.lastY = null;
        this.lastZ = null;
    };

    //start listening for devicemotion
    Shake.prototype.start = function () {
        this.reset();
        if (this.hasDeviceMotion) {
            window.addEventListener('devicemotion', this, false);
        }
    };

    //stop listening for devicemotion
    Shake.prototype.stop = function () {
        if (this.hasDeviceMotion) {
            window.removeEventListener('devicemotion', this, false);
        }
        this.reset();
    };

    //calculates if shake did occur
    Shake.prototype.devicemotion = function (e) {
        var current = e.accelerationIncludingGravity;
        var currentTime;
        var timeDifference;
        var deltaX = 0;
        var deltaY = 0;
        var deltaZ = 0;

        if ((this.lastX === null) && (this.lastY === null) && (this.lastZ === null)) {
            this.lastX = current.x;
            this.lastY = current.y;
            this.lastZ = current.z;
            return;
        }

        deltaX = Math.abs(this.lastX - current.x);
        deltaY = Math.abs(this.lastY - current.y);
        deltaZ = Math.abs(this.lastZ - current.z);

        if (((deltaX > this.options.threshold) && (deltaY > this.options.threshold)) || ((deltaX > this.options.threshold) && (deltaZ > this.options.threshold)) || ((deltaY > this.options.threshold) && (deltaZ > this.options.threshold))) {
            //calculate time in milliseconds since last shake registered
            currentTime = new Date();
            timeDifference = currentTime.getTime() - this.lastTime.getTime();

            if (timeDifference > this.options.timeout) {
                this.event.detail.strength = Math.sqrt(Math.pow((current.x), 2) + Math.pow((current.y), 2) + Math.pow((current.z), 2));
                window.dispatchEvent(this.event);
                this.lastTime = new Date();
            }
        }

        this.lastX = current.x;
        this.lastY = current.y;
        this.lastZ = current.z;

    };

    //event handler
    Shake.prototype.handleEvent = function (e) {
        if (typeof (this[e.type]) === 'function') {
            return this[e.type](e);
        }
    };

    return Shake;
}));
	 var result = document.getElementById("result");
    var oHand=document.getElementById('hand');
    var iNum = 1;
    var isTimer=null;
    var myShakeEvent = new Shake({
        threshold: 10
    });

    myShakeEvent.start();

    window.addEventListener('shake', shakeEventDidOccur, false);
	
		window.addEventListener('shake', shakeEventDidOccur, false);
	 	function shakeEventDidOccur (){
		document.getElementById('bgaudio').play();
        oHand.className='hand hand-animate shaker';
        isTimer=setInterval(function(){
            iNum--;
            if(iNum==0){
                clearInterval(isTimer);
                oHand.className='hand hand-animate';
              
                document.getElementById("j_clear").style.display = "block";
				window.removeEventListener("shake",shakeEventDidOccur);  
				  iNum = 1;
            }
        },1000);
    }
	
   
		document.getElementById("result").onclick=function(){
		document.getElementById("j_clear").style.display='none';
		 window.addEventListener('shake', shakeEventDidOccur, false);
	};	
		document.getElementById("j_win").onclick=function(){
		document.getElementById("j_clear").style.display='none';
		 window.addEventListener('shake', shakeEventDidOccur, false);
	};
	$("body").css("height",$(window).height()+"px");
	$(".z-head").css("height",$(window).height()+"px");
	setInterval(function() {
					tick("j_time",2015, 9, 30,2,2,2);
				}, 1000);

				function tick(name,year, mon, day,shi,fen,miao) {
					// 目标时间
					var oTargetDate = new Date();
					oTargetDate.setYear(year);
					oTargetDate.setMonth(mon, day); // 6月1日
					oTargetDate.setHours(shi,fen,miao, 0);
					var nTarget = oTargetDate.getTime();
                    console.log(nTarget);
					// 当前时间
					var oNowDate = new Date();
					var nNow = oNowDate.getTime();
					// 总秒数
					var total = parseInt((nTarget - nNow) / 1000);
					// 转换
					var d = parseInt(total / 86400);
					total %= 86400;
					var h = parseInt(total / 3600);
					total %= 3600;
					var m = parseInt(total / 60);
					total %= 60;
					var s = total;
			
					document.getElementById(name).innerHTML='倒计时：' + d + '天' + h + '小时' + m + '分钟' + s + '秒';
				}
			
}