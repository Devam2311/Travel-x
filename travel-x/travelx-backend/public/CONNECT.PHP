<?php
$username = $_POST['username'];
$password = $_POST['password'];

$conn = new mysqli('localhost','root','','login');
if($conn->connect_error){
    die('connection faild :' .$conn->connect_error);
}else{
    $stmt = $conn->prepare("insert into registration(username,password) value(?,?)");
    $stmt -> bind_param("ss",$username,$password);
    $stmt -> executr();
    echo "registration successfuly...";
    $stmt -> close();
    $conn -> close();
}