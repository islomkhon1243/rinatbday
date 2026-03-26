const bootScreen = document.getElementById("bootScreen");
const stars = document.getElementById("stars");
const note = document.getElementById("note");
const partyBtn = document.getElementById("partyBtn");
const repeatPartyBtn = document.getElementById("repeatPartyBtn");
const unlockBtn = document.getElementById("unlockBtn");
const messageCard = document.getElementById("messageCard");
const moreLootBtn = document.getElementById("moreLootBtn");
const lootGrid = document.getElementById("lootGrid");
const modeDisplay = document.getElementById("modeDisplay");
const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));

const modes = {
  developer: {
    title: "Developer Mode",
    text: "В этом режиме Ринат превращает хаос в систему, а сложные задачи — в понятные и красивые решения. Легенда говорит, что баги сами начинают бояться его ещё до релиза.",
    color: "rgba(118,228,255,0.28)",
    items: [
      "+ Архитектурное мышление выше эпического уровня",
      "+ Умение держать качество на дистанции",
      "+ Спокойный контроль даже в самые плотные дедлайны"
    ]
  },
  dota: {
    title: "Dota Mode",
    text: "Тактическое мышление, внимание к таймингам и умение держать ритм до конца. Этот режим активирует концентрацию, самообладание и желание красиво закрывать игру.",
    color: "rgba(255,123,213,0.3)",
    items: [
      "+ Контроль темпа и ситуации на карте",
      "+ Высокая устойчивость к напряжённым моментам",
      "+ Бонус к игровому чутью и хладнокровию"
    ]
  },
  simulator: {
    title: "Simulator Mode",
    text: "Режим для тех, кто умеет получать удовольствие от процесса, ценит детали и любит ощущение контроля. Здесь Ринат особенно силён в спокойствии и точности.",
    color: "rgba(139,255,139,0.28)",
    items: [
      "+ Максимальный immersion bonus",
      "+ Точность и внимание к мелочам",
      "+ Особый бафф на внутренний комфорт"
    ]
  },
  guitar: {
    title: "Guitar Mode",
    text: "Режим внутреннего ритма, роста и удовольствия от музыки. Здесь важны упорство, настроение и та самая атмосфера, ради которой хочется брать инструмент в руки снова.",
    color: "rgba(168,85,247,0.28)",
    items: [
      "+ Постепенная и уверенная прокачка навыка",
      "+ Бонус к настроению и творческой энергии",
      "+ Уровень душевности заметно повышен"
    ]
  }
};

const bonusPool = [
  ["+18 к харизме", "Усиливает и без того мощное впечатление, которое ты производишь на людей вокруг."],
  ["+50 к хорошему настроению", "Работает особенно эффективно в компании близких людей и после вкусной еды."],
  ["Epic drop: яркий год", "Добавляет больше запоминающихся моментов, побед и приятных сюрпризов."],
  ["+30 к музыкальному прогрессу", "Для новых аккордов, уверенности и кайфа от гитары."],
  ["+25 к дорожному удовольствию", "Пассивный бонус к классным поездкам и хорошим маршрутам на Bayon."],
  ["Legendary skin: спокойствие", "Позволяет ещё красивее проходить любые жизненные квесты."],
  ["+35 к энергии", "Для жизни, работы, отдыха, хобби и всех планов, которые хочется реализовать."],
  ["+28 к удачным матчам", "Слегка повышает шанс на приятные игровые сессии и нужных тиммейтов."]
];

function showNote(text) {
  note.textContent = text;
  note.classList.add("show");
  clearTimeout(showNote.timer);
  showNote.timer = setTimeout(() => note.classList.remove("show"), 2200);
}

function createStars() {
  for (let i = 0; i < 70; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2.2 + "s";
    star.style.animationDuration = 1.8 + Math.random() * 2.5 + "s";
    stars.appendChild(star);
  }
}

function launchConfetti(count = 60) {
  const gradients = [
    "linear-gradient(180deg, #76e4ff, #c4f4ff)",
    "linear-gradient(180deg, #a855f7, #e2b9ff)",
    "linear-gradient(180deg, #8bff8b, #d6ffd6)",
    "linear-gradient(180deg, #ff7bd5, #ffd0ef)"
  ];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDuration = 3 + Math.random() * 2.8 + "s";
    piece.style.transform = `translateY(0) rotate(${Math.random() * 180}deg)`;
    piece.style.background = gradients[Math.floor(Math.random() * gradients.length)];
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6200);
  }
}

function unlockMessage() {
  messageCard.classList.add("revealed");
  launchConfetti(90);
  showNote("Сообщение разблокировано ✨");
  document.querySelector("#secret").scrollIntoView({ behavior: "smooth", block: "center" });
}

function addLootCards() {
  const shuffled = [...bonusPool].sort(() => Math.random() - 0.5).slice(0, 3);
  lootGrid.innerHTML = "";

  shuffled.forEach(([title, text]) => {
    const card = document.createElement("div");
    card.className = "loot-card reveal visible";
    card.innerHTML = `<strong>${title}</strong><span>${text}</span>`;
    lootGrid.appendChild(card);
  });

  showNote("Новый лут успешно выбит");
}

function setMode(key) {
  const mode = modes[key];
  if (!mode) return;

  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === key);
  });

  modeDisplay.style.setProperty("--mode-color", mode.color);
  modeDisplay.innerHTML = `
    <div class="mode-kicker">Current Mode</div>
    <h3>${mode.title}</h3>
    <p>${mode.text}</p>
    <div class="mode-list">
      ${mode.items.map((item) => `<div>${item}</div>`).join("")}
    </div>
  `;

  showNote(mode.title + " активирован");
}

function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");

      if (entry.target.querySelectorAll(".bar-fill").length) {
        entry.target.querySelectorAll(".bar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll(".reveal, .panel").forEach((el) => observer.observe(el));
}

createStars();
observeReveals();

setTimeout(() => {
  bootScreen.classList.add("hidden");
  launchConfetti(24);
  showNote("Система поздравления готова");
}, 3400);

unlockBtn.addEventListener("click", unlockMessage);

partyBtn.addEventListener("click", () => {
  launchConfetti(80);
  showNote("Праздничный режим включён 🎉");
});

repeatPartyBtn.addEventListener("click", () => {
  launchConfetti(70);
  showNote("Поздравление повторно активировано");
});

moreLootBtn.addEventListener("click", addLootCards);

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});