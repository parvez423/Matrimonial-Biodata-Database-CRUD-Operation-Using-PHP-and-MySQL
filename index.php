<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport"
content="width=device-width, initial-scale=1.0">

<title>Matrimonial Biodata</title>

<link rel="stylesheet"
href="style.css">

</head>

<body>

<div class="biodata-card">

<h1>💕 MATRIMONIAL BIODATA</h1>

<div class="subhead">
please fill all details..
</div>

<form action="insert.php"
method="POST">

<div class="form-grid">

<div class="field full-width">

<label>Full Name *</label>

<input type="text"
id="fullName"
name="full_name">

</div>

<div class="field">

<label>Gender *</label>

<div class="radio-group">

<input type="radio"
name="gender"
value="male"> Male

<input type="radio"
name="gender"
value="female"> Female

<input type="radio"
name="gender"
value="other"> Other

</div>

</div>

<div class="field">

<label>Date of Birth *</label>

<input type="date"
name="dob">

</div>

<div class="field">

<label>Religion *</label>

<select name="religion">

<option value="muslim">
Muslim
</option>

<option value="hindu">
Hindu
</option>

<option value="christian">
Christian
</option>

</select>

</div>

<div class="field">

<label>Mother Tongue *</label>

<input type="text"
name="mother_tongue">

</div>

<div class="field">

<label>Height *</label>

<input type="number"
name="height">

</div>

<div class="field">

<label>Marital Status *</label>

<select name="marital_status">

<option value="never">
Never Married
</option>

<option value="divorced">
Divorced
</option>

</select>

</div>

<div class="field full-width">

<label>Education *</label>

<input type="text"
name="education">

</div>

<div class="field full-width">

<label>Occupation *</label>

<input type="text"
name="occupation">

</div>

<div class="field">

<label>City *</label>

<input type="text"
name="city">

</div>

<div class="field">

<label>State *</label>

<input type="text"
name="state">

</div>

<div class="field full-width">

<label>Mobile *</label>

<input type="text"
name="mobile">

</div>

<div class="field full-width">

<label>Email *</label>

<input type="email"
name="email">

</div>

<div class="field full-width">

<label>About *</label>

<textarea
name="about">
</textarea>

</div>

</div>

<hr>

<button type="submit"
name="submit">

Submit Biodata

</button>

</form>

</div>

</body>
</html>