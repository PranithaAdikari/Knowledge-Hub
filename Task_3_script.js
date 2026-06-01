const quizData = [
{
question:"Which language is used for styling web pages?",
answers:["HTML","CSS","Java","Python"],
correct:"CSS"
},
{
question:"Which tag is used for JavaScript?",
answers:["<script>","<style>","<js>","<javascript>"],
correct:"<script>"
},
{
question:"Which CSS feature helps make websites responsive?",
answers:["Tables","Media Queries","Forms","Lists"],
correct:"Media Queries"
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){

document.getElementById("question").innerText =
quizData[currentQuestion].question;

const answersDiv =
document.getElementById("answers");

answersDiv.innerHTML="";

quizData[currentQuestion].answers.forEach(answer=>{

const button=document.createElement("button");

button.innerText=answer;

button.onclick=()=>checkAnswer(answer);

answersDiv.appendChild(button);

});
}

function checkAnswer(answer){

if(answer===quizData[currentQuestion].correct){
score++;
}

nextQuestion();
}

function nextQuestion(){

currentQuestion++;

if(currentQuestion<quizData.length){
loadQuestion();
}
else{
document.getElementById("question").innerText="Quiz Completed";
document.getElementById("answers").innerHTML="";
document.getElementById("score").innerText=
"Your Score: "+score+"/"+quizData.length;
}
}


async function getJoke(){

const response = await fetch(
"https://official-joke-api.appspot.com/random_joke"
);

const data = await response.json();

document.getElementById("joke").innerText =
data.setup + " - " + data.punchline;
}

loadQuestion();