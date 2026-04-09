<?php

include 'db.php';

$id=$_GET['id'];

$sql="DELETE FROM biodata WHERE id=$id";

mysqli_query($conn,$sql);

header("Location:view.php");

?>