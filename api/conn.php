<?php 
   define('db_host','localhost');
   define('db_user','root');
   define('db_pass','');
   define('db_name','busterblog2');

   $conn=new mysqli(db_host,db_user,db_pass) or die('unknow database connection');
   $conn->query('create database if not exists '. db_name);
   $conn->select_db(db_name);
?>