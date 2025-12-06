var gamePattern=[];
var userClickedPattern=[];
var started=false;
var level=0;
var buttonColours=["red", "blue", "green", "yellow"];

function nextSequence(){
    userClickedPattern=[];
    level++;
    $("h1").text("Level "+level);
    var randomNumber=(Math.floor(4*Math.random()));
    var randomChosenColour=buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    playSound(randomChosenColour);
    $("#"+randomChosenColour).fadeOut(100).fadeIn(100);
}

$(".btn").on("click",function (){
    var userChosenColour=$(this).attr("id");
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer((userClickedPattern.length)-1);
});

function playSound(name){
    var audio=new Audio("./sounds/"+name+".mp3");
    audio.play();
}

function animatePress(currentColour){
$("#"+currentColour).addClass("pressed");
setTimeout(function (){
    $("#"+currentColour).removeClass("pressed");
    }
    ,100
);
}

//start the game while pressing any key
$(document).on("keydown",function (){
    if(!started){
        $("h1").text("Level 0");
        started=true;
        nextSequence();
    }
});

function checkAnswer(currentLevel){
    if(userClickedPattern[currentLevel]===gamePattern[currentLevel]){
        console.log("success");
        console.log("User pattern:"+userClickedPattern);
        console.log("Game pattern:"+gamePattern);
        if(userClickedPattern.length===gamePattern.length){
            setTimeout(nextSequence,1000);
        }
    }
    else{
        console.log("wrong");
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(function (){
            $("body").removeClass("game-over");
        }
        ,200
        );
        $("body").fadeOut(100).fadeIn(100);
        $("h1").text("Game Over, Press Any Key to Restart");
        startOver();
    }
}

function startOver(){
level=0;
gamePattern=[];
started=false;
}
