<?php

include 'db.php';

if(isset($_POST['submit'])){

$full_name=$_POST['full_name'];
$gender=$_POST['gender'];
$dob=$_POST['dob'];
$religion=$_POST['religion'];
$mother_tongue=$_POST['mother_tongue'];
$height=$_POST['height'];
$marital_status=$_POST['marital_status'];
$education=$_POST['education'];
$occupation=$_POST['occupation'];
$city=$_POST['city'];
$state=$_POST['state'];
$mobile=$_POST['mobile'];
$email=$_POST['email'];
$about=$_POST['about'];

$sql="INSERT INTO biodata
(full_name,gender,dob,religion,
mother_tongue,height,marital_status,
education,occupation,city,state,
mobile,email,about)

VALUES

('$full_name','$gender','$dob',
'$religion','$mother_tongue',
'$height','$marital_status',
'$education','$occupation',
'$city','$state','$mobile',
'$email','$about')";

mysqli_query($conn,$sql);

header("Location:view.php");

}

?>