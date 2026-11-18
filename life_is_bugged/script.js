// Small interactions for Life Is Bugged
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  // Problem archive filters
  const filterButtons = document.querySelectorAll("[data-filter]");
  const problemCards = document.querySelectorAll(".list-card[data-category]");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      problemCards.forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    });
  });

  // Relatability votes are local demo interactions (not saved to a server)
  document.querySelectorAll("[data-vote]").forEach(button => {
    button.addEventListener("click", () => {
      const count = button.querySelector("b");
      const alreadyVoted = button.classList.toggle("voted");
      const original = Number(button.dataset.original || count.textContent);
      button.dataset.original = String(original);
      count.textContent = String(original + (alreadyVoted ? 1 : 0));
      button.querySelector("span").textContent = alreadyVoted ? "You agree!" : "Relatable";
      button.firstChild.textContent = alreadyVoted ? "♥ " : "♡ ";
    });
  });

  // Random silly fix generator
  const fixes = {
    fridge: [
      ["THE FRIDGE NEEDS A REBOOT", "Close the door. Count to ten. Reopen it like you're checking a software update. If the food hasn't changed, unfortunately the patch failed.", 12],
      ["CONSULT THE CHEESE", "Stare into the fridge and ask the cheese what it thinks. It has been there longer than you and probably has wisdom.", 3],
      ["A BREAKTHROUGH IN SCIENCE", "Try turning the kitchen lights off and on. This will not create food, but you may feel like an engineer.", 7]
    ],
    overthink: [
      ["THE PUNCTUATION INVESTIGATION", "Put your phone down for five minutes. If they were mad, they will still be mad. If they weren't, you just wrote a 12-part documentary for nothing.", 18],
      ["TEXT A LAWYER (YOUR MOM)", "Read the message out loud in a normal voice. If it sounds normal, stop assigning it a soundtrack and a villain.", 23],
      ["DEPLOY THE SHRUG", "Remember: you cannot solve a conversation by staring at it harder. Close the app. Go look at a tree.", 31]
    ],
    broke: [
      ["THE FINANCIAL WEATHER REPORT", "Current forecast: mostly broke with a chance of noodles. Avoid checking food delivery apps until conditions improve.", 2],
      ["BECOME A HOME CHEF", "Combine pantry ingredients and give the dish a fancy name. 'Pasta à la Tuesday' sounds expensive and is still pasta.", 15],
      ["THE BUDGETING MIRROR", "Look in the mirror and say, 'We are not buying a little treat today.' Then walk away from the little treat.", 9]
    ],
    late: [
      ["TIME IS A SOCIAL CONSTRUCT", "Set your clock five minutes ahead. Then remember you did that and arrive exactly as late as before, but with extra steps.", 11],
      ["THE PREPARATION PREQUEL", "Put your keys, bag, and shoes by the door tonight. Tomorrow you can spend the saved time looking for your phone.", 38],
      ["SPEEDRUN MODE", "Prepare everything before you sit down. Sitting down is a trap invented by furniture.", 21]
    ],
    tired: [
      ["HAVE YOU TRIED SLEEP™", "Drink some water, stretch, and consider whether you are simply running on three hours of sleep and pure vibes.", 42],
      ["LOW POWER MODE: HUMAN", "Cancel one unnecessary task, take a short break, and stop expecting your body to run like a brand-new laptop.", 67],
      ["THE CAFFEINE COUNCIL", "Before another coffee, try actual rest. The council has reviewed your case and requests one nap.", 24]
    ],
    phone: [
      ["THE LAST WORDS", "Tell your phone you loved the good times. Then immediately find a charger because emotional closure does not charge lithium-ion batteries.", 4],
      ["EMERGENCY POWER WALK", "Go get the charger. This is the rare problem where the solution is literally in another room.", 89],
      ["AIRPLANE MODE HERO", "Turn on low-power mode and stop opening the battery settings every six seconds to watch the number not change.", 55]
    ],
    awkward: [
      ["NEW IDENTITY UNLOCKED", "You are allowed to be a human who occasionally does weird things. If needed, replay the moment only 47 more times.", 6],
      ["THE HAIR ADJUSTMENT", "If you waved at the wrong person, turn it into a stretch. If you said 'you too' to the waiter, accept your new life.", 19],
      ["BREAKING NEWS: NOBODY NOTICED", "Most people are too busy replaying their own awkward moments to keep a documentary about yours.", 73]
    ],
    procrastinate: [
      ["THE TWO-MINUTE DECEPTION", "Promise yourself you will work for only two minutes. Start the task before your brain calls an emergency meeting.", 34],
      ["CLOSE THE 47 TABS", "Put your phone away, choose one tiny next step, and do that before reorganizing your entire desk for the third time.", 62],
      ["THE DEADLINE SUMMONS", "Imagine the assignment due in 10 minutes. Now remove the panic and keep the focus. The panic is not required.", 28]
    ]
  };
  const select = document.querySelector("#problem-select");
  const generateButton = document.querySelector("#generate-fix");
  if (select && generateButton) {
    generateButton.addEventListener("click", () => {
      const options = fixes[select.value] || fixes.fridge;
      const pick = options[Math.floor(Math.random() * options.length)];
      document.querySelector("#result-title").textContent = pick[0];
      document.querySelector("#result-text").textContent = pick[1];
      document.querySelector("#result-score").textContent = `${pick[2]}%`;
      const box = document.querySelector("#result-box");
      box.classList.remove("result-pop");
      void box.offsetWidth;
      box.classList.add("result-pop");
    });
  }
});
