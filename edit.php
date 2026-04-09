<?php

include 'db.php';

$id=$_GET['id'];

$sql="SELECT * FROM biodata WHERE id=$id";

$result=mysqli_query($conn,$sql);

$row=mysqli_fetch_assoc($result);

if(isset($_POST['update'])){

$name=$_POST['full_name'];

$mobile=$_POST['mobile'];

$update="UPDATE biodata
SET full_name='$name',
mobile='$mobile'
WHERE id=$id";

mysqli_query($conn,$update);

header("Location:view.php");

}

?>

<form method="POST">

Name:

<input type="text"
name="full_name"
value="<?php echo $row['full_name']; ?>">

Mobile:

<input type="text"
name="mobile"
value="<?php echo $row['mobile']; ?>">

<input type="submit"
name="update"
value="Update">

</form>