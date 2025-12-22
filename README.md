<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gamers</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: #a30a82;
    }

    .navbar {
      background: #d86cbd;
      padding: 12px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      color: #fff;
      font-size: 24px;
      font-weight: bold;
    }

    .menu a {
      color: #fff;
      margin: 0 12px;
      text-decoration: none;
      font-weight: 600;
    }

    .search-box input {
      padding: 8px 12px;
      border-radius: 6px;
      border: none;
    }
  </style>
</head>

<body>

  <div class="navbar">
    <div class="logo">Gammers</div>

    <div class="menu">
      <a href="#">Home</a>
      <a href="#">About</a>
      <a href="#">Games</a>
      <a href="#">Tournaments</a>
      <a href="#">Contact</a>
    </div>

    <div class="search-box">
      <input type="text" placeholder="Search Games">
    </div>
  </div>

</body>
</html>
