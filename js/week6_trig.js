var canvas;
var context;
var timer;
var interval;
var player;
var pearl;

canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

player = new GameObject();
player.force = 1;

pearl = new GameObject({x:200, y:200, width:25, color:"cyan"});

// friction
var fX = .80;
var fY = .80;

var angle = 0;

// gravity gets added to the vy
var gravity = 0;

interval = 1000/60;
timer = setInterval(animate, interval);

function animate()
{
    context.clearRect(0,0,canvas.width, canvas.height);

    /*-----------This function moves the player-----------*/

    // w and s move forward and backward
    // a and d rotate the triangle
    angularMovement();

    // calculate distance between player and pearl
    var dx = player.x - pearl.x;
    var dy = player.y - pearl.y;
    var distance = Math.sqrt(dx * dx + dy * dy);

    // move pearl toward player when within 300 pixels
    if(distance < 300)
    {
        pearl.vx = dx / distance * 2;
        pearl.vy = dy / distance * 2;
        pearl.move();
    }

    // if pearl hits player
    if(distance < 20)
    {
        // Stop the game animation
        clearInterval(timer);

        // Load explosion image
        var img = new Image();

        img.src = "https://raw.githubusercontent.com/Skulflesk/lvl-6-big-boss/main/Images/EXPLOAD.png";

        img.onload = function()
        {
            // Clear canvas
            context.clearRect(0, 0, canvas.width, canvas.height);

            // Display explosion image
            context.drawImage(img, player.x - 50, player.y - 50, 100, 100);

			context.font = "30px Arial";
context.fillStyle = "red";
context.textAlign = "center";
context.fillText("DEAD", canvas.width / 2, canvas.height / 2 + 100);

            // Wait 3 seconds before reloading
            setTimeout(function()
            {
                location.reload();
            }, 3000);
        };

        return;
    }

    player.drawTriangle();
    pearl.drawCircle();
}

function angularMovement()
{
    if(w)
    {
        // Convert Angle to Radians
        var radians = player.angle * Math.PI/180;

        // Calculate acceleration modifiers
        player.ax = Math.cos(radians);
        player.ay = Math.sin(radians);

        player.vx += player.ax * player.force;
        player.vy += player.ay * player.force;
    }

    if(s)
    {
        // Convert Angle to Radians
        var radians = player.angle * Math.PI/180;

        // Calculate acceleration modifiers
        player.ax = Math.cos(radians);
        player.ay = Math.sin(radians);

        player.vx += player.ax * -player.force;
        player.vy += player.ay * -player.force;
    }

    // Rotate Counter Clockwise
    if(a)
    {
        player.angle-=2;
    }

    // Rotate Clockwise
    if(d)
    {
        player.angle+=2;
    }

    // Apply physics to velocity
    player.vx *= fX;
    player.vy *= fY;

    // Apply gravity to velocity
    player.vy += gravity;

    // Move player
    player.move();
}