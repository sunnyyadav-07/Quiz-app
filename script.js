// const url =
//   "https://quizmania-api.p.rapidapi.com/trivia-filtered?category=geography&difficulty=easy";
// async function getQuiz() {
//   let response = await fetch(url);
//   let data = await response.json();
//   console.log(data);
// }
// getQuiz();
// const url =
//   "https://gk-quiz.p.rapidapi.com/api/v1/category-questions?categoryID=67a3757721723ec51501a1a3";
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': 'a2f1b25042mshfd6ed2a0923e209p112f85jsn4786fc6feb25',
// 		'x-rapidapi-host': 'gk-quiz.p.rapidapi.com'
// 	}
// };

const validCategories = [
  "arts_and_literature",
  "film_and_tv",
  "food_and_drink",
  "general_knowledge",
  "geography",
  "history",
  "music",
  "science",
  "society_and_culture",
  "sport_and_leisure",
];
let submitBtn = document.querySelector(".submitBtn");
let infoFromUser = document.querySelector(".infoFromUser");
let quizSection = document.querySelector(".quizSection");
let category = document.querySelector("#category");
let quizLimit = document.querySelector("#quizLimit");
let quizLevel = document.querySelector("#quizLevel");
let playAgain = document.querySelector(".endResult");
let restartBtn = document.querySelector(".restartBtn");
let scoreUpdate = document.querySelector(".endResult p");
const quizCategory = document.querySelector(".quizCategory");
const difficultyLvl = document.querySelector(".difficultyLvl");
const categories = document.querySelector(".categories");
const levels = document.querySelector(".levels");
const categoryInput = quizCategory.querySelector("p");
const levelInput = difficultyLvl.querySelector("p");
quizCategory.addEventListener("click", showCategories);
function showCategories() {
  categories.classList.toggle("displayNone");
  if (!categories.classList.contains("displayNone")) {
    levels.classList.add("displayNone");
  }
}
difficultyLvl.addEventListener("click", showLvl);
function showLvl() {
  levels.classList.toggle("displayNone");
  if (!levels.classList.contains("displayNone")) {
    categories.classList.add("displayNone");
  }
}
quizLimit.addEventListener("click", () => {
  levels.classList.add("displayNone");
  categories.classList.add("displayNone");
});
let selectedCategory = "";
let selectedLevel = "";
categories.addEventListener("click", (e) => {
  const clicked = e.target.closest("p");
  if (clicked) {
    selectedCategory = clicked.innerText.trim();
    categories.classList.add("displayNone");
    categoryInput.innerText = selectedCategory;
    // console.log("Selected Category:", selectedCategory);
  }
  // selectedCategory = e.target.innerText;
});
levels.addEventListener("click", (e) => {
  const clicked = e.target.closest("p");
  if (clicked) {
    selectedLevel = clicked.innerText.trim();
    levels.classList.add("displayNone");
    levelInput.innerText = selectedLevel;
    // console.log("Selected Category:", selectedCategory);
  }
  // selectedLevel = e.target.innerText;
});

function userInfo() {
  return new Promise((resolve) => {
    submitBtn.addEventListener("click", (e) => {
      e.preventDefault();

      let selectedLimit = quizLimit.value;
      if (selectedLimit == "" || selectedCategory == "" || selectedLevel == 0) {
        alert("please fill the form completely");
        return;
      }
      resolve([selectedCategory, selectedLimit, selectedLevel.toLowerCase()]);
      infoFromUser.style.display = "none";
      quizSection.style.display = "block";
    });
  });
}
let url = "";
let data = "";
let index = 0;
let score = 0;
gettingUsrInfoToStartQuiz();
async function gettingUsrInfoToStartQuiz() {
  let info = await userInfo();
  console.log(info);
  url = `https://the-trivia-api.com/v2/questions?categories=${info[0]}&limit=${info[1]}&difficulties=${info[2]}`;
  data = await getQuiz();
  rightOptionChecker(data, index);
}

async function getQuiz() {
  let response = await fetch(url);
  let data = await response.json();
  console.log(data);
  console.log(data.length);
  setTheQuiz(data, index);
  return data;
}
function setTheQuiz(data, index) {
  const shuffledArr = [
    ...data[index].incorrectAnswers,
    data[index].correctAnswer,
  ];
  let randomInd = Math.floor(Math.random() * 4);
  for (const ind in shuffledArr) {
    [shuffledArr[randomInd], shuffledArr[ind]] = [
      shuffledArr[ind],
      shuffledArr[randomInd],
    ];
  }
  document.querySelector(".question").innerText =
    `${index + 1}.  ` + data[index].question.text;
  document.querySelector(".allOptions").innerHTML = "";
  let options = document.querySelector(".allOptions");
  options.innerHTML = ` <div class="option">${shuffledArr[0]}</div>
            <div class="option">${shuffledArr[1]}</div>
            <div class="option">${shuffledArr[2]}</div>
            <div class="option">${shuffledArr[3]}</div>`;

  options.querySelectorAll(".option").forEach((el) => {
    el.style.border = `1px solid black`;
  });
}
// let data = getQuiz();
// rightOptionChecker(data);
function rightOptionChecker(data, index) {
  let allOptions = document.querySelector(".allOptions");
  allOptions.addEventListener("click", checkAnswer);
  async function checkAnswer(e) {
    let res = await data;
    if (
      e.target.innerText.trim().toLowerCase() ==
      res[index].correctAnswer.trim().toLowerCase()
    ) {
      score++;
      e.target.style.backgroundColor = "rgba(0, 128, 0, 0.514)";
      document.querySelector(".allOptions").classList.add("no-hover");
      document.querySelector(".nextForm").style.display = "block";
      allOptions.removeEventListener("click", checkAnswer);
    } else {
      e.target.style.backgroundColor = "rgba(209, 8, 8, 0.613)";
      let options = allOptions.querySelectorAll(".option");
      options.forEach((option) => {
        if (
          option.innerText.trim().toLowerCase() ==
          res[index].correctAnswer.trim().toLowerCase()
        ) {
          option.style.backgroundColor = "rgba(0, 128, 0, 0.514)";
        }
        option.style.pointerEvents = "none";
      });
      allOptions.removeEventListener("click", checkAnswer);
      document.querySelector(".nextForm").style.display = "block";
    }
  }
}

function showNextQuiz() {
  document.querySelector(".nextQuizBtn").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(".allOptions").classList.remove("no-hover");
    if (index < data.length - 1) {
      index++;
      setTheQuiz(data, index);
      rightOptionChecker(data, index);
      return;
    } else {
      let block = "block";
      let none = "none";
      scoreUpdate.innerText = `You scored ${score} out of ${data.length}!`;
      if (score === data.length) {
        // document.querySelector("#tsparticles").style.display = "block";
        celebrate();
        console.log("sunny");
      }
      document.querySelector(".nextForm").style.display = "none";
      settingDisplays(block, none, none);
      restartBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        let flex = "flex";
        let none = "none";
        // document.querySelector("#tsparticles").style.display = "none";
        settingDisplays(none, flex, none);
        categoryInput.innerText = "choose the category";
        levelInput.innerText = "choose the level";
        quizLimit.value = "";
        index = 0;
        score = 0;
        data = await getQuiz();
        rightOptionChecker(data, index);
      });
    }
  });
}
showNextQuiz();
function settingDisplays(first, sec, third) {
  playAgain.style.display = `${first}`;
  infoFromUser.style.display = `${sec}`;
  quizSection.style.display = `${third}`;
}
// confetti function

function celebrate() {
  const duration = 5 * 1000,
    animationEnd = Date.now() + duration,
    defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // since particles fall down, start a bit higher than random
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
    );
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    );
  }, 250);
}
