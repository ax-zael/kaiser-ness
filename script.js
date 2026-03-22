let index = 0;

/* =======================
   SCENES
======================= */
const scenes = [

  {
    name: "Ness",
    text: "Kaiser… you missed on purpose again, didn’t you?",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "Missed? Don’t be ridiculous. I was simply redecorating the air.",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_smirk.png"
  },

  {
    name: "Ness",
    text: "That ball hit the post three times…",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "Exactly. Precision.",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_smirk.png",
    effect: "sparkle"
  },

  {
    name: "Ness",
    text: "…That’s not what precision means.",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "You worry too much, Ness. As long as you pass to me, everything will look perfect in the end.",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Ness",
    text: "I always pass to you.",
    bg: "assets/bg_field.png",
    left: "assets/ness_happy.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Ness",
    text: "But… what if one day you don’t need me anymore?",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png",
    effect: "sad"
  },

  {
    name: "Kaiser",
    text: "…What kind of boring thought is that?",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Ness",
    text: "I’m serious.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "Then listen carefully.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_ego.png",
    effect: "ego"
  },

  {
    name: "Kaiser",
    text: "I don’t need you.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_ego.png",
    effect: "break"
  },

  {
    name: "Ness",
    text: "…Oh.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "I choose you.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_smirk.png",
    effect: "sparkle"
  },

  {
    name: "Ness",
    text: "…You’re the worst.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_smirk.png"
  },

  {
    name: "Kaiser",
    text: "And yet you’re still here.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_smirk.png"
  },

  {
    name: "Ness",
    text: "…Yeah.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_smirk.png",
    choices: [
      { text: "Stay by Kaiser’s side", next: 17 },
      { text: "Challenge Kaiser", next: 20 },
      { text: "Walk away silently", next: 23 }
    ]
  },

  /* ROUTE 1 */
  {
    name: "Kaiser",
    text: "Good choice. Stay where you belong.",
    bg: "assets/bg_field.png",
    left: "assets/ness_happy.png",
    right: "assets/kaiser_smirk.png"
  },

  {
    name: "Ness",
    text: "…Always.",
    bg: "assets/bg_field.png",
    left: "assets/ness_happy.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "",
    text: "ENDING: Loyal Shadow 🖤",
    bg: "assets/bg_field.png",
    left: "",
    right: "",
    end: true
  },

  /* ROUTE 2 */
  {
    name: "Ness",
    text: "Then prove it. I won’t just follow anymore.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "…Heh. That’s more interesting.",
    bg: "assets/bg_field.png",
    left: "assets/ness_normal.png",
    right: "assets/kaiser_ego.png",
    effect: "ego"
  },

  {
    name: "",
    text: "ENDING: Rising Rival ⚡",
    bg: "assets/bg_field.png",
    left: "",
    right: "",
    end: true
  },

  /* ROUTE 3 */
  {
    name: "Ness",
    text: "…I’m done.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_normal.png"
  },

  {
    name: "Kaiser",
    text: "…Tch.",
    bg: "assets/bg_field.png",
    left: "assets/ness_sad.png",
    right: "assets/kaiser_ego.png"
  },

  {
    name: "",
    text: "ENDING: Silent Goodbye 🌙",
    bg: "assets/bg_field.png",
    left: "",
    right: "",
    end: true
  }

];

/* =======================
   START GAME
======================= */
function startGame() {
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  showScene(0);
}

/* =======================
   SHOW SCENE
======================= */
function showScene(i) {
  index = i;
  const scene = scenes[i];

  document.getElementById("name").innerText = scene.name;
  document.getElementById("text").innerText = scene.text;

  document.getElementById("background").style.backgroundImage =
    `url('${scene.bg}')`;

  document.getElementById("leftChar").src = scene.left || "";
  document.getElementById("rightChar").src = scene.right || "";

  setFocus(scene.name);
  applyEffects(scene.effect);

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  if (scene.choices) {
    document.getElementById("nextBtn").style.display = "none";

    scene.choices.forEach(c => {
      const btn = document.createElement("button");
      btn.innerText = c.text;
      btn.onclick = () => showScene(c.next);
      choicesDiv.appendChild(btn);
    });

  } else {
    document.getElementById("nextBtn").style.display = "block";
  }

  if (scene.end) {
    document.getElementById("nextBtn").style.display = "none";
  }
}

/* =======================
   NEXT
======================= */
function nextScene() {
  const next = scenes[index + 1];
  if (!next || scenes[index].end) return;
  showScene(index + 1);
}

/* =======================
   FOCUS
======================= */
function setFocus(speaker) {
  const left = document.getElementById("leftChar");
  const right = document.getElementById("rightChar");

  left.classList.remove("active", "inactive");
  right.classList.remove("active", "inactive");

  if (speaker === "Ness") {
    left.classList.add("active");
    right.classList.add("inactive");
  }

  if (speaker === "Kaiser") {
    right.classList.add("active");
    left.classList.add("inactive");
  }
}

/* =======================
   EFFECTS
======================= */
function applyEffects(effect) {
  document.body.style.filter = "none";

  if (effect === "sad") {
    document.body.style.filter = "brightness(0.7)";
  }

  if (effect === "ego") {
    document.body.style.filter = "contrast(1.3)";
  }

  if (effect === "break") {
    document.body.style.filter = "grayscale(0.6)";
  }
}