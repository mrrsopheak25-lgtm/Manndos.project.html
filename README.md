index.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        height: 100%;
        overflow: hidden;
        font-family: Arial, sans-serif;
        background: #ae0b83;
      }

      .navbar {
        width: 100%;
        background: #d86cbd;
        padding: 12px 40px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        white-space: nowrap;
      }

      .logo {
        color: rgb(255, 255, 255);
        font-size: 24px;
        font-weight: bold;
        transition: 0.3s;
      }

      .logo:hover {
        color: #0d92cf;
      }

      .menu {
        display: flex;
        gap: 30px;
      }

      .menu a {
        color: white;
        text-decoration: none;
        font-size: 16px;
        font-weight: 600;
        transition: 0.3s;
      }

      .menu a:hover {
        color: #0d92cf;
      }

      .search-box {
        display: flex;
        align-items: center;
        background: white;
        border-radius: 5px;
        padding: 4px 10px;
        transition: 0.3s;
      }

      .search-box:hover {
        border: 2px solid #5ab3ff;
      }

      .search-box input {
        border: none;
        outline: none;
        padding: 4px;
      }

      @media (max-width: 900px) {
        .navbar {
          padding: 10px 20px;
        }

        .menu {
          gap: 18px;
        }

        .menu a {
          font-size: 14px;
        }

        .logo {
          font-size: 20px;
        }

        .search-box input {
          width: 90px;
        }
      }

      @media (max-width: 600px) {
        .menu {
          gap: 10px;
        }

        .menu a {
          font-size: 12px;
        }

        .logo {
          font-size: 18px;
        }

        .search-box input {
          width: 70px;
        }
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
        <input type="text" placeholder="Search Games " />
      </div>
    </div>
  </body>
</html>
