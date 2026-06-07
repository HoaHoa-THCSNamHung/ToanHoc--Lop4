const questions = [
  {
    level: "⭐⭐⭐⭐",
    text: "Tổng của hai số là 86. Hiệu của hai số là 18. Hai số đó là:",
    options: ["52 và 34", "54 và 32", "50 và 36", "56 và 30"],
    answer: 0,
    hint: "Lấy tổng cộng hiệu: 86 + 18 = 104. Số lớn là 104 : 2 = 52. Số bé là 52 - 18 = 34."
  },
  {
    level: "⭐⭐⭐⭐",
    text: "Tổng số bi của An và Bình là 120 viên. An nhiều hơn Bình 24 viên. Hỏi mỗi bạn có bao nhiêu viên bi?",
    options: ["An 72 viên, Bình 48 viên", "An 70 viên, Bình 50 viên", "An 68 viên, Bình 52 viên", "An 74 viên, Bình 46 viên"],
    answer: 0,
    hint: "An nhiều hơn nên An là số lớn. Số bi của An là (120 + 24) : 2 = 72. Bình có 72 - 24 = 48 viên."
  },
  {
    level: "⭐⭐⭐⭐",
    text: "Một lớp có tổng số học sinh nam và nữ là 38 bạn. Số bạn nam nhiều hơn số bạn nữ 4 bạn. Lớp đó có:",
    options: ["21 nam, 17 nữ", "20 nam, 18 nữ", "22 nam, 16 nữ", "19 nam, 19 nữ"],
    answer: 0,
    hint: "Số nam là số lớn. Lấy 38 + 4 = 42, rồi 42 : 2 = 21. Vậy có 21 nam và 17 nữ."
  },
  {
    level: "⭐⭐⭐⭐",
    text: "Hai thùng có tất cả 96 lít dầu. Thùng thứ nhất nhiều hơn thùng thứ hai 12 lít. Mỗi thùng có:",
    options: ["54 lít và 42 lít", "52 lít và 44 lít", "56 lít và 40 lít", "50 lít và 46 lít"],
    answer: 0,
    hint: "Thùng thứ nhất là số lớn. Số lớn là (96 + 12) : 2 = 54. Số bé là 54 - 12 = 42."
  },
  {
    level: "⭐⭐⭐⭐⭐",
    text: "Tổng hai số là số tròn chục lớn nhất có hai chữ số. Hiệu hai số là 30. Hai số đó là:",
    options: ["60 và 30", "65 và 25", "70 và 20", "75 và 15"],
    answer: 0,
    hint: "Số tròn chục lớn nhất có hai chữ số là 90. Số lớn là (90 + 30) : 2 = 60. Số bé là 30."
  },
  {
    level: "⭐⭐⭐⭐⭐",
    text: "Một cửa hàng bán được tổng cộng 248 kg gạo nếp và gạo tẻ. Gạo tẻ nhiều hơn gạo nếp 64 kg. Hỏi mỗi loại có bao nhiêu ki-lô-gam?",
    options: ["Gạo tẻ 156 kg, gạo nếp 92 kg", "Gạo tẻ 150 kg, gạo nếp 98 kg", "Gạo tẻ 160 kg, gạo nếp 88 kg", "Gạo tẻ 154 kg, gạo nếp 94 kg"],
    answer: 0,
    hint: "Gạo tẻ là phần nhiều hơn. Gạo tẻ là (248 + 64) : 2 = 156 kg. Gạo nếp là 156 - 64 = 92 kg."
  },
  {
    level: "⭐⭐⭐⭐⭐",
    text: "Tổng tuổi của hai anh em là 34 tuổi. Anh hơn em 8 tuổi. Hỏi anh và em mỗi người bao nhiêu tuổi?",
    options: ["Anh 21 tuổi, em 13 tuổi", "Anh 20 tuổi, em 14 tuổi", "Anh 22 tuổi, em 12 tuổi", "Anh 19 tuổi, em 15 tuổi"],
    answer: 0,
    hint: "Anh là số lớn. Tuổi anh là (34 + 8) : 2 = 21. Tuổi em là 21 - 8 = 13."
  },
  {
    level: "⭐⭐⭐⭐⭐",
    text: "Hai số có tổng bằng 312. Nếu số lớn hơn số bé 48 đơn vị thì hai số đó là:",
    options: ["180 và 132", "178 và 134", "182 và 130", "176 và 136"],
    answer: 0,
    hint: "Muốn tìm số lớn, lấy tổng cộng hiệu rồi chia 2: (312 + 48) : 2 = 180. Số bé là 180 - 48 = 132."
  },
  {
    level: "🏆 Nguyễn Trãi",
    text: "Một đội trồng cây có hai nhóm. Cả hai nhóm trồng được 456 cây. Nếu nhóm Một trồng thêm 18 cây nữa thì nhóm Một nhiều hơn nhóm Hai 72 cây. Hỏi ban đầu mỗi nhóm trồng được bao nhiêu cây?",
    options: ["Nhóm Một 255 cây, nhóm Hai 201 cây", "Nhóm Một 264 cây, nhóm Hai 192 cây", "Nhóm Một 246 cây, nhóm Hai 210 cây", "Nhóm Một 237 cây, nhóm Hai 219 cây"],
    answer: 0,
    hint: "Khi nhóm Một trồng thêm 18 cây, khoảng hơn là 72 cây. Ban đầu nhóm Một chỉ hơn nhóm Hai 72 - 18 = 54 cây. Số cây nhóm Một là (456 + 54) : 2 = 255."
  },
  {
    level: "🏆 Nguyễn Trãi",
    text: "Tổng số trang Minh đọc trong hai ngày là 188 trang. Nếu ngày thứ nhất đọc bớt 10 trang thì ngày thứ nhất vẫn nhiều hơn ngày thứ hai 26 trang. Hỏi mỗi ngày Minh đọc bao nhiêu trang?",
    options: ["Ngày thứ nhất 112 trang, ngày thứ hai 76 trang", "Ngày thứ nhất 107 trang, ngày thứ hai 81 trang", "Ngày thứ nhất 109 trang, ngày thứ hai 79 trang", "Ngày thứ nhất 114 trang, ngày thứ hai 74 trang"],
    answer: 0,
    hint: "Sau khi bớt 10 trang, ngày thứ nhất còn hơn 26 trang. Vậy ban đầu ngày thứ nhất hơn ngày thứ hai 26 + 10 = 36 trang. Ngày thứ nhất đọc (188 + 36) : 2 = 112 trang."
  }
];

const questionNumber = document.getElementById("questionNumber");
const levelText = document.getElementById("levelText");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const questionText = document.getElementById("questionText");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

function renderQuestion() {
  const item = questions[currentIndex];
  selectedAnswer = null;
  answered = false;

  questionNumber.textContent = `Câu ${currentIndex + 1}/10`;
  levelText.textContent = item.level;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  scoreText.textContent = `${score}/10`;
  questionText.textContent = item.text;
  feedback.className = "feedback hidden";
  feedback.textContent = "";
  checkBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  answers.innerHTML = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span>${option}`;
    button.addEventListener("click", () => chooseAnswer(index));
    answers.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (answered) return;

  selectedAnswer = index;
  [...answers.children].forEach((button, buttonIndex) => {
    const isSelected = buttonIndex === index;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-checked", String(isSelected));
  });
}

function checkAnswer() {
  if (selectedAnswer === null) {
    feedback.className = "feedback try";
    feedback.textContent = "Em hãy chọn một đáp án trước nhé.";
    return;
  }

  const item = questions[currentIndex];
  const buttons = [...answers.children];
  answered = true;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    if (index === selectedAnswer && selectedAnswer !== item.answer) button.classList.add("wrong");
  });

  if (selectedAnswer === item.answer) {
    score += 1;
    scoreText.textContent = `${score}/10`;
    feedback.className = "feedback good";
    feedback.textContent = "Chính xác! Em làm rất tốt.";
  } else {
    feedback.className = "feedback try";
    feedback.textContent = item.hint;
  }

  checkBtn.classList.add("hidden");
  nextBtn.textContent = currentIndex === questions.length - 1 ? "Xem điểm" : "Câu tiếp";
  nextBtn.classList.remove("hidden");
}

function goNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  questionNumber.textContent = "Xong 10/10";
  levelText.textContent = "Hoàn thành";
  progressBar.style.width = "100%";
  finalScore.textContent = `Em đạt ${score}/10 điểm`;

  if (score === 10) {
    finalMessage.textContent = "Tuyệt vời! Em đã nắm rất chắc cách tìm hai số khi biết tổng và hiệu.";
  } else if (score >= 7) {
    finalMessage.textContent = "Rất khá! Em chỉ cần luyện thêm vài câu nâng cao là sẽ chắc hơn.";
  } else {
    finalMessage.textContent = "Cố lên! Hãy nhớ: số lớn bằng tổng cộng hiệu rồi chia 2.";
  }
}

function restartGame() {
  currentIndex = 0;
  score = 0;
  quizCard.classList.remove("hidden");
  resultCard.classList.add("hidden");
  renderQuestion();
}

checkBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", goNext);
restartBtn.addEventListener("click", restartGame);

renderQuestion();
