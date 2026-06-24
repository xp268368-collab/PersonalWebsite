<?php
session_start();


$code = trim($_POST['code']);
	if($_SESSION["helloweba_math"]){
			if($code==$_SESSION["helloweba_math"]){
			   echo '1';
			}else{
				echo '2';	
			}
			
		}else if($_COOKIE['helloweba_math']){
			$_SESSION["helloweba_math"]=$_COOKIE['helloweba_math'];
			if($code==$_SESSION["helloweba_math"]){
			   echo '1';
			}else{
				echo '2';	
			}
	}else{
		echo '2';
	}
?>
