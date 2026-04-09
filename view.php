<?php

include 'db.php';

$sql="SELECT * FROM biodata";

$result=mysqli_query($conn,$sql);

?>

<h2>Biodata List</h2>

<table border="1">

<tr>
<th>ID</th>
<th>Name</th>
<th>Gender</th>
<th>Mobile</th>
<th>Action</th>
</tr>

<?php

while($row=mysqli_fetch_assoc($result)){

echo "<tr>";

echo "<td>".$row['id']."</td>";
echo "<td>".$row['full_name']."</td>";
echo "<td>".$row['gender']."</td>";
echo "<td>".$row['mobile']."</td>";

echo "<td>

<a href='edit.php?id=".$row['id']."'>Edit</a>

<a href='delete.php?id=".$row['id']."'>Delete</a>

</td>";

echo "</tr>";

}

?>

</table>