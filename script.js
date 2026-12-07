const stops = [
  {
    title: "THE BEGINNING",
    category: "OUR FIRST MEMORY",
    question: "İlk date'e çıktığımız yerin adı neydi?",
    answers: ["Saray Muhallebicisi", "Sultanahmet Köftecisi", "Pennylane", "Lala"],
    correct: 2,
    success: "İlk buluşmamızın adresi… Pennylane. ❤️ Bazı güzel hikâyeler tam da orada başlıyor.",
    miss: "Küçük bir hafıza kontrolü daha yapalım mı? İlk date'imizin adresi Pennylane'di. 😉"
  },
  {
    title: "THE PERFECT ESCAPE",
    category: "OUR HAPPY PLACE",
    question: "Evimiz gibi hissettiğimiz yer neresi?",
    answers: ["Milport", "Rakı Masası", "Bond", "Araba :)"],
    correct: 0,
    success: "Milport! Çünkü bazen bir yerin güzel olması için bizim olmamız yeterli. 🥰",
    miss: "Bir ipucu: Kendimizi evimizde gibi hissettiğimiz yer… Milport! ❤️"
  },
  {
    title: "THE ADVENTURE",
    category: "A LITTLE CONFESSION",
    question: "Berlin seyahatin boyunca kaç gün boyunca yapayalnız kaldım?",
    answers: ["5", "7", "8", "9"],
    correct: 3,
    success: "Tam 9 gün! Ama bak, bu soruyu bile tatlı bir anıya çevirdik. 😄",
    miss: "Takvimleri bir daha kontrol edelim… Cevap 9 gündü! Bunu unutmadık, değil mi? 😜"
  },
  {
    title: "JUST YOU & ME",
    category: "OUR SPECIAL LANGUAGE",
    question: "Unutkanlık yapan ya da sinir eden sevgiliye nasıl seslenilir?",
    answers: ["Canın sağ olsun hayatım", "Boşver yavrum", "Biraz dikkatli ol canım", "Leylaaaam benim <3"],
    correct: 3,
    success: "Leylaaaam benim! ❤️ İşte bizim dilimizden anlayan biri. <3",
    miss: "Olur mu hiç? Bizim özel hitabımızı hatırlayalım: Leylaaaam benim! ❤️"
  },
  {
    title: "THE FINAL DESTINATION",
    category: "THE MOST IMPORTANT ANSWER",
    question: "Aşağıdaki şehirlerden hangisine gelirim seninle?",
    answers: ["Barcelona <3", "Roma", "Berlin", "Seninle her yere gelirim"],
    correct: 3,
    success: "İşte doğru cevap! Çünkü önemli olan şehir değil, yan yana olmak. 🌍❤️",
    miss: "Şehirlerin hiç önemi yok… Doğru cevap: Seninle her yere gelirim. ❤️"
  }
];

let current = 0;
let selected = null;
let locked = false;

const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const finale = document.getElementById("finale");
const $ = id => document.getElementById(id);

function showScreen(screen) {
  [welcome, quiz, finale].forEach(el => el.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderStop() {
  const stop = stops[current];
  selected = null;
  locked = false;
  $("stopNumber").textContent = `STOP 0${current + 1} / 05`;
  $("stopTitle").textContent = stop.title;
  $("questionCategory").textContent = stop.category;
  $("questionText").textContent = stop.question;
  $("progressFill").style.width = `${((current + 1) / stops.length) * 100}%`;
  $("progressText").textContent = `0${current + 1} / 05`;
  $("feedback").textContent = "";
  $("nextBtn").disabled = true;
  $("nextBtn").innerHTML = current === stops.length - 1 ? 'SON SÜRPRİZE GİT <span>♡</span>' : 'DEVAM ET <span>→</span>';
  const holder = $("answers");
  holder.innerHTML = "";
  stop.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.innerHTML = `<span class="letter">${String.fromCharCode(65 + index)})</span><span></span>`;
    button.querySelector("span:last-child").textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    holder.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (locked) return;
  selected = index;
  locked = true;
  const stop = stops[current];
  const buttons = [...$("answers").querySelectorAll(".answer")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === stop.correct) button.classList.add("correct");
    if (i === index && index !== stop.correct) button.classList.add("wrong");
    if (i === index) button.classList.add("selected");
  });
  $("feedback").textContent = index === stop.correct ? stop.success : stop.miss;
  $("nextBtn").disabled = false;
}

$("startBtn").addEventListener("click", () => {
  current = 0;
  renderStop();
  showScreen(quiz);
});

$("nextBtn").addEventListener("click", () => {
  if (!locked) return;
  if (current < stops.length - 1) {
    current++;
    renderStop();
  } else {
    showScreen(finale);
  }
});

$("replayBtn").addEventListener("click", () => {
  current = 0;
  renderStop();
  showScreen(welcome);
});

document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  current = 0;
  showScreen(welcome);
});
