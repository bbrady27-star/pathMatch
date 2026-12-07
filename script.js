(function () {
    "use strict";
  
    // =====================================================
    // CAREER DATA
    // =====================================================
  
    const CAREERS = [
      {
        id: "rm",
        name: "Riley Martinez",
        role: "Video Game Designer, Indie Studio",
        initials: "RM",
        avatar: "teal",
        quote:
          "Started by making mods for games I loved. Now I design the levels other people mod.",
        tags: [
          { label: "Creative", cls: "tag-blue" },
          { label: "Tech", cls: "tag-purple" },
          { label: "Team-based", cls: "tag-green" }
        ],
        tagKeys: ["creative", "tech", "team"]
      },
  
      {
        id: "jn",
        name: "Jamie Ng",
        role: "UX Researcher",
        initials: "JN",
        avatar: "purple",
        quote:
          "I watch people struggle with a screen for ten minutes so nobody else has to.",
        tags: [
          { label: "Analytical", cls: "tag-green" },
          { label: "Tech", cls: "tag-purple" },
          { label: "People-focused", cls: "tag-blue" }
        ],
        tagKeys: ["analytical", "tech", "people"]
      },
  
      {
        id: "to",
        name: "Tariq Osei",
        role: "Sports Physical Therapist",
        initials: "TO",
        avatar: "orange",
        quote:
          "Every athlete I see just wants one thing: to feel like themselves again.",
        tags: [
          { label: "Hands-on", cls: "tag-green" },
          { label: "People-focused", cls: "tag-blue" },
          { label: "Analytical", cls: "tag-purple" }
        ],
        tagKeys: ["hands-on", "people", "analytical"]
      },
  
      {
        id: "cb",
        name: "Chloe Bennett",
        role: "Animator, Streaming Studio",
        initials: "CB",
        avatar: "pink",
        quote:
          "I get paid to make things move that were never alive.",
        tags: [
          { label: "Creative", cls: "tag-blue" },
          { label: "Tech", cls: "tag-purple" },
          { label: "Hands-on", cls: "tag-green" }
        ],
        tagKeys: ["creative", "tech", "hands-on"]
      },
  
      {
        id: "mf",
        name: "Malik Foster",
        role: "Robotics Technician",
        initials: "MF",
        avatar: "blue",
        quote:
          "Half my job is building it. The other half is figuring out why it stopped listening to me.",
        tags: [
          { label: "Tech", cls: "tag-purple" },
          { label: "Hands-on", cls: "tag-green" },
          { label: "Analytical", cls: "tag-blue" }
        ],
        tagKeys: ["tech", "hands-on", "analytical"]
      },
  
      {
        id: "sr",
        name: "Sofia Reyes",
        role: "Event Marketing Manager",
        initials: "SR",
        avatar: "green",
        quote:
          "A good launch feels like a party where everyone secretly already knows the schedule.",
        tags: [
          { label: "Creative", cls: "tag-blue" },
          { label: "People-focused", cls: "tag-green" },
          { label: "Team-based", cls: "tag-purple" }
        ],
        tagKeys: ["creative", "people", "team"]
      }
    ];
  
    const PREVIEW_MATCH = {
      rm: 92,
      jn: 87,
      to: 81,
      cb: 76,
      mf: 71,
      sr: 66
    };
  
  
    // =====================================================
    // QUIZ DATA
    // =====================================================
  
    const QUIZ = [
      {
        q: "A group project falls apart the night before it's due. What is your first move?",
        options: [
          {
            label: "Rally the team and reassign the work",
            tags: ["team", "people"]
          },
          {
            label: "Figure out what broke and fix it",
            tags: ["analytical", "tech"]
          },
          {
            label: "Come up with a new creative plan",
            tags: ["creative"]
          }
        ]
      },
  
      {
        q: "Which workspace sounds best to you?",
        options: [
          {
            label: "Quiet desk, headphones on, deep focus",
            tags: ["tech", "analytical"]
          },
          {
            label: "Busy room with lots of people collaborating",
            tags: ["team", "people"]
          },
          {
            label: "Moving around and working with your hands",
            tags: ["hands-on"]
          }
        ]
      },
  
      {
        q: "Something stops working. What do you naturally do?",
        options: [
          {
            label: "Trace the problem step-by-step",
            tags: ["analytical"]
          },
          {
            label: "Ask someone what they noticed",
            tags: ["people", "team"]
          },
          {
            label: "Try rebuilding it a different way",
            tags: ["creative", "hands-on"]
          }
        ]
      },
  
      {
        q: "Which compliment would mean the most to you?",
        options: [
          {
            label: "You explained that so clearly",
            tags: ["people"]
          },
          {
            label: "I never would have thought of that",
            tags: ["creative"]
          },
          {
            label: "You caught something everyone else missed",
            tags: ["analytical"]
          }
        ]
      },
  
      {
        q: "Which tool would you rather learn?",
        options: [
          {
            label: "A code editor",
            tags: ["tech", "analytical"]
          },
          {
            label: "Design software",
            tags: ["creative", "tech"]
          },
          {
            label: "A spreadsheet tracking a large project",
            tags: ["analytical", "team"]
          }
        ]
      },
  
      {
        q: "What kind of project sounds most exciting?",
        options: [
          {
            label: "Build or repair something",
            tags: ["hands-on", "tech"]
          },
          {
            label: "Create something people will see",
            tags: ["creative"]
          },
          {
            label: "Help someone solve a problem",
            tags: ["people", "analytical"]
          }
        ]
      }
    ];
  
  
    // =====================================================
    // STATE
    // =====================================================
  
    const state = {
      deck: [...CAREERS],
      saved: [],
      passed: [],
      history: [],
      tagCounts: {},
      quizIndex: 0,
      quizDone: false,
      exploredCount: 0
    };
  
  
    // =====================================================
    // DOM REFERENCES
    // =====================================================
  
    const headerSub =
      document.getElementById("headerSub");
  
    const cardSlot =
      document.getElementById("cardSlot");
  
    const btnSkip =
      document.getElementById("btnSkip");
  
    const btnSave =
      document.getElementById("btnSave");
  
    const btnUndo =
      document.getElementById("btnUndo");
  
    const quizIntro =
      document.getElementById("quizIntro");
  
    const btnStartQuiz =
      document.getElementById("btnStartQuiz");
  
    const quizProgress =
      document.getElementById("quizProgress");
  
    const quizCard =
      document.getElementById("quizCard");
  
    const matchListPhone =
      document.getElementById("matchListPhone");
  
    const profileBody =
      document.getElementById("profileBody");
  
    const interestPreview =
      document.getElementById("interestPreview");
  
    const interestResults =
      document.getElementById("interestResults");
  
    const interestResultsList =
      document.getElementById("interestResultsList");
  
    const interestPanelDescription =
      document.getElementById("interestPanelDescription");
  
    const navButtons =
      document.querySelectorAll(".nav-item");
  
    const screens =
      document.querySelectorAll(".screen");
  
  
    // =====================================================
    // HEADER TEXT
    // =====================================================
  
    const HEADER_TEXT = {
      quiz:
        "Let's find careers that match your interests",
  
      discover:
        "Swipe to explore careers and mentors that fit you",
  
      matches:
        "Careers you've saved, ranked by fit",
  
      profile:
        "Your interests and activity"
    };
  
  
    // =====================================================
    // SCREEN SWITCHING
    // =====================================================
  
    function switchScreen(screenName) {
      screens.forEach(function (screen) {
        screen.classList.toggle(
          "is-active",
          screen.dataset.screen === screenName
        );
      });
  
      navButtons.forEach(function (button) {
        button.classList.toggle(
          "is-active",
          button.dataset.target === screenName
        );
      });
  
      if (headerSub) {
        headerSub.textContent =
          HEADER_TEXT[screenName] || "";
      }
  
      if (screenName === "discover") {
        renderCard();
      }
  
      if (screenName === "matches") {
        renderMatches();
      }
  
      if (screenName === "profile") {
        renderProfile();
      }
  
      if (screenName === "quiz" && state.quizDone) {
        showQuizIntro();
      }
    }
  
  
    navButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const target =
          button.dataset.target;
  
        if (target) {
          switchScreen(target);
        }
      });
    });
  
  
    // =====================================================
    // MATCH CALCULATION
    // =====================================================
  
    function matchFor(career) {
      if (!state.quizDone) {
        return PREVIEW_MATCH[career.id] || 50;
      }
  
      return career.computedMatch || 50;
    }
  
  
    function computeMatches() {
      let highestScore = 1;
  
      CAREERS.forEach(function (career) {
        let score = 0;
  
        career.tagKeys.forEach(function (tag) {
          score +=
            state.tagCounts[tag] || 0;
        });
  
        career.rawScore = score;
  
        if (score > highestScore) {
          highestScore = score;
        }
      });
  
      CAREERS.forEach(function (career) {
        const percentage =
          (career.rawScore / highestScore) * 97;
  
        career.computedMatch =
          Math.max(
            35,
            Math.round(percentage)
          );
      });
    }
  
  
    // =====================================================
    // INTEREST DASHBOARD
    // =====================================================
  
    function renderInterestDashboard() {
      if (
        !interestPreview ||
        !interestResults ||
        !interestResultsList ||
        !interestPanelDescription
      ) {
        return;
      }
  
      if (!state.quizDone) {
        interestPreview.style.display =
          "grid";
  
        interestResults.style.display =
          "none";
  
        interestPanelDescription.textContent =
          "Complete the PathMatch quiz to discover the interests that stand out most in how you like to think, work, create, and solve problems.";
  
        return;
      }
  
      const interestNames = {
        creative: "Creative",
        tech: "Technology",
        people: "People-focused",
        analytical: "Analytical",
        "hands-on": "Hands-on",
        team: "Team-based"
      };
  
      const interests =
        Object.keys(state.tagCounts)
          .map(function (key) {
            return {
              key: key,
              name:
                interestNames[key] || key,
              score:
                state.tagCounts[key]
            };
          })
          .sort(function (a, b) {
            return b.score - a.score;
          });
  
      const highest =
        interests.length
          ? interests[0].score
          : 1;
  
      interestPreview.style.display =
        "none";
  
      interestResults.style.display =
        "block";
  
      interestPanelDescription.textContent =
        "These are the interests that showed up most strongly in your answers. PathMatch uses them to calculate your career matches.";
  
      interestResultsList.innerHTML =
        interests
          .slice(0, 4)
          .map(function (interest, index) {
            const percent =
              Math.round(
                (interest.score / highest) *
                  100
              );
  
            return `
              <div class="interest-result">
  
                <div class="interest-result-top">
  
                  <span class="interest-result-name">
                    ${index + 1}. ${interest.name}
                  </span>
  
                  <span class="interest-result-score">
                    ${percent}%
                  </span>
  
                </div>
  
                <div class="interest-bar">
  
                  <div
                    class="interest-bar-fill"
                    style="width: ${percent}%"
                  ></div>
  
                </div>
  
              </div>
            `;
          })
          .join("");
    }
  
  
    // =====================================================
    // START QUIZ
    // =====================================================
  
    if (btnStartQuiz) {
      btnStartQuiz.addEventListener(
        "click",
        function () {
          quizIntro.style.display = "none";
  
          quizProgress.style.display =
            "flex";
  
          quizCard.style.display =
            "block";
  
          renderQuiz();
        }
      );
    }
  
  
    // =====================================================
    // QUIZ
    // =====================================================
  
    function renderQuiz() {
      if (
        !quizProgress ||
        !quizCard
      ) {
        return;
      }
  
      quizProgress.innerHTML = "";
  
      QUIZ.forEach(function (
        question,
        index
      ) {
        const dot =
          document.createElement("span");
  
        if (index < state.quizIndex) {
          dot.classList.add("done");
        }
  
        if (index === state.quizIndex) {
          dot.classList.add("current");
        }
  
        quizProgress.appendChild(dot);
      });
  
  
      // QUIZ COMPLETE
      if (
        state.quizIndex >= QUIZ.length
      ) {
        computeMatches();
  
        state.quizDone = true;
  
        state.deck =
          [...CAREERS].sort(
            function (a, b) {
              return (
                matchFor(b) -
                matchFor(a)
              );
            }
          );
  
        state.passed = [];
  
        quizProgress.style.display =
          "none";
  
        quizCard.style.display =
          "block";
  
        quizCard.innerHTML = `
          <div class="quiz-done">
  
            <p class="quiz-eyebrow">
              YOUR MATCHES ARE READY
            </p>
  
            <h3>
              We found careers that match your interests.
            </h3>
  
            <p>
              PathMatch used your answers to calculate which
              careers fit how you like to think, create,
              work, and solve problems.
            </p>
  
            <div class="loading-results">
              Building your matches...
            </div>
  
          </div>
        `;
  
        renderInterestDashboard();
  
        setTimeout(function () {
          switchScreen("discover");
        }, 1400);
  
        return;
      }
  
  
      const question =
        QUIZ[state.quizIndex];
  
      const optionsHTML =
        question.options
          .map(function (
            option,
            index
          ) {
            return `
              <button
                class="quiz-option"
                data-index="${index}"
                type="button"
              >
                ${option.label}
              </button>
            `;
          })
          .join("");
  
      quizCard.innerHTML = `
        <p class="quiz-eyebrow">
          Question ${state.quizIndex + 1}
          of ${QUIZ.length}
        </p>
  
        <p class="quiz-question">
          ${question.q}
        </p>
  
        <div class="quiz-options">
          ${optionsHTML}
        </div>
      `;
  
      const optionButtons =
        quizCard.querySelectorAll(
          ".quiz-option"
        );
  
      optionButtons.forEach(function (
        button
      ) {
        button.addEventListener(
          "click",
          function () {
            const optionIndex =
              Number(
                button.dataset.index
              );
  
            const selectedOption =
              question.options[
                optionIndex
              ];
  
            selectedOption.tags.forEach(
              function (tag) {
                state.tagCounts[tag] =
                  (
                    state.tagCounts[tag] ||
                    0
                  ) + 1;
              }
            );
  
            state.quizIndex++;
  
            renderQuiz();
          }
        );
      });
    }
  
  
    // =====================================================
    // DISCOVER CARD
    // =====================================================
  
    function renderCard() {
      if (!cardSlot) {
        return;
      }
  
      cardSlot.innerHTML = "";
  
      if (state.deck.length === 0) {
        const empty =
          document.createElement("div");
  
        empty.className =
          "deck-empty";
  
        empty.innerHTML = `
          <h3>
            You've explored every path!
          </h3>
  
          <p>
            Check your saved matches or
            bring back careers you skipped.
          </p>
  
          ${
            state.passed.length
              ? `
                <button
                  id="btnReshuffle"
                  type="button"
                >
                  Bring Back Skipped Careers
                </button>
              `
              : ""
          }
        `;
  
        cardSlot.appendChild(empty);
  
        const reshuffleButton =
          document.getElementById(
            "btnReshuffle"
          );
  
        if (reshuffleButton) {
          reshuffleButton.addEventListener(
            "click",
            function () {
              state.deck =
                [...state.passed];
  
              state.passed = [];
  
              renderCard();
            }
          );
        }
  
        updateButtons();
  
        return;
      }
  
      const career =
        state.deck[0];
  
      const tagsHTML =
        career.tags
          .map(function (tag) {
            return `
              <span
                class="tag ${tag.cls}"
              >
                ${tag.label}
              </span>
            `;
          })
          .join("");
  
      const card =
        document.createElement("div");
  
      card.className = "card";
  
      card.innerHTML = `
        <div
          class="card-photo avatar-${career.avatar}"
        >
  
          <span class="match-badge">
            ${matchFor(career)}% match
          </span>
  
          <span class="avatar-initials">
            ${career.initials}
          </span>
  
        </div>
  
        <div class="card-body">
  
          <h2>
            ${career.name}
          </h2>
  
          <p class="role">
            ${career.role}
          </p>
  
          <div class="tags">
            ${tagsHTML}
          </div>
  
          <p class="quote">
            “${career.quote}”
          </p>
  
        </div>
  
        <div class="swipe-hint save">
          SAVE
        </div>
  
        <div class="swipe-hint skip">
          SKIP
        </div>
      `;
  
      cardSlot.appendChild(card);
  
      attachSwipe(card, career);
  
      updateButtons();
    }
  
  
    // =====================================================
    // BUTTON STATE
    // =====================================================
  
    function updateButtons() {
      const noCards =
        state.deck.length === 0;
  
      if (btnSkip) {
        btnSkip.disabled = noCards;
  
        btnSkip.style.opacity =
          noCards ? "0.4" : "1";
      }
  
      if (btnSave) {
        btnSave.disabled = noCards;
  
        btnSave.style.opacity =
          noCards ? "0.4" : "1";
      }
  
      if (btnUndo) {
        const noHistory =
          state.history.length === 0;
  
        btnUndo.disabled =
          noHistory;
  
        btnUndo.style.opacity =
          noHistory ? "0.4" : "1";
      }
    }
  
  
    // =====================================================
    // SWIPE
    // =====================================================
  
    function attachSwipe(
      card,
      career
    ) {
      let startX = 0;
      let currentX = 0;
      let dragging = false;
  
      const saveHint =
        card.querySelector(
          ".swipe-hint.save"
        );
  
      const skipHint =
        card.querySelector(
          ".swipe-hint.skip"
        );
  
      card.addEventListener(
        "pointerdown",
        function (event) {
          dragging = true;
  
          startX = event.clientX;
  
          card.setPointerCapture(
            event.pointerId
          );
        }
      );
  
      card.addEventListener(
        "pointermove",
        function (event) {
          if (!dragging) {
            return;
          }
  
          currentX =
            event.clientX - startX;
  
          card.style.transform = `
            translateX(${currentX}px)
            rotate(${currentX / 18}deg)
          `;
  
          if (saveHint) {
            saveHint.style.opacity =
              currentX > 20
                ? Math.min(
                    1,
                    currentX / 100
                  )
                : 0;
          }
  
          if (skipHint) {
            skipHint.style.opacity =
              currentX < -20
                ? Math.min(
                    1,
                    Math.abs(currentX) /
                      100
                  )
                : 0;
          }
        }
      );
  
      card.addEventListener(
        "pointerup",
        function () {
          if (!dragging) {
            return;
          }
  
          dragging = false;
  
          if (currentX > 90) {
            animateAndCommit(
              career,
              "save"
            );
          } else if (
            currentX < -90
          ) {
            animateAndCommit(
              career,
              "skip"
            );
          } else {
            card.style.transition =
              "transform 0.25s ease";
  
            card.style.transform =
              "translateX(0) rotate(0deg)";
  
            if (saveHint) {
              saveHint.style.opacity = 0;
            }
  
            if (skipHint) {
              skipHint.style.opacity = 0;
            }
  
            setTimeout(function () {
              card.style.transition = "";
            }, 250);
          }
  
          currentX = 0;
        }
      );
    }
  
  
    // =====================================================
    // SAVE / SKIP
    // =====================================================
  
    function commitSwipe(
      career,
      action
    ) {
      const careerIndex =
        state.deck.indexOf(career);
  
      if (careerIndex === -1) {
        return;
      }
  
      state.deck.splice(
        careerIndex,
        1
      );
  
      state.history.push({
        career: career,
        action: action
      });
  
      state.exploredCount++;
  
      if (action === "save") {
        if (
          !state.saved.includes(career)
        ) {
          state.saved.push(career);
        }
      } else {
        if (
          !state.passed.includes(career)
        ) {
          state.passed.push(career);
        }
      }
  
      renderCard();
  
      renderMatches();
    }
  
  
    function animateAndCommit(
      career,
      action
    ) {
      const card =
        cardSlot.querySelector(
          ".card"
        );
  
      if (!card) {
        commitSwipe(
          career,
          action
        );
  
        return;
      }
  
      card.style.transition =
        "transform 0.3s ease, opacity 0.3s ease";
  
      if (action === "save") {
        card.style.transform =
          "translateX(450px) rotate(18deg)";
      } else {
        card.style.transform =
          "translateX(-450px) rotate(-18deg)";
      }
  
      card.style.opacity = "0";
  
      setTimeout(function () {
        commitSwipe(
          career,
          action
        );
      }, 250);
    }
  
  
    if (btnSkip) {
      btnSkip.addEventListener(
        "click",
        function () {
          if (state.deck[0]) {
            animateAndCommit(
              state.deck[0],
              "skip"
            );
          }
        }
      );
    }
  
  
    if (btnSave) {
      btnSave.addEventListener(
        "click",
        function () {
          if (state.deck[0]) {
            animateAndCommit(
              state.deck[0],
              "save"
            );
          }
        }
      );
    }
  
  
    // =====================================================
    // UNDO
    // =====================================================
  
    if (btnUndo) {
      btnUndo.addEventListener(
        "click",
        function () {
          const lastAction =
            state.history.pop();
  
          if (!lastAction) {
            return;
          }
  
          const career =
            lastAction.career;
  
          if (
            lastAction.action ===
            "save"
          ) {
            state.saved =
              state.saved.filter(
                function (item) {
                  return (
                    item.id !== career.id
                  );
                }
              );
          }
  
          if (
            lastAction.action ===
            "skip"
          ) {
            state.passed =
              state.passed.filter(
                function (item) {
                  return (
                    item.id !== career.id
                  );
                }
              );
          }
  
          state.deck.unshift(career);
  
          state.exploredCount =
            Math.max(
              0,
              state.exploredCount - 1
            );
  
          renderCard();
  
          renderMatches();
        }
      );
    }
  
  
    // =====================================================
    // CLICKABLE MATCH ROW
    // =====================================================
  
    function matchRowHTML(career) {
      return `
        <button
          class="match-item match-link"
          type="button"
          data-career-id="${career.id}"
        >
  
          <span
            class="avatar avatar-${career.avatar}"
          >
            ${career.initials}
          </span>
  
          <div class="match-info">
  
            <strong>
              ${career.name}
            </strong>
  
            <span>
              ${career.role}
            </span>
  
          </div>
  
          <span class="score">
            ${matchFor(career)}%
          </span>
  
          <span class="match-arrow">
            ›
          </span>
  
        </button>
      `;
    }
  
  
    // =====================================================
    // MATCHES SCREEN
    // =====================================================
  
    function renderMatches() {
      if (!matchListPhone) {
        return;
      }
  
      const savedCareers =
        [...state.saved].sort(
          function (a, b) {
            return (
              matchFor(b) -
              matchFor(a)
            );
          }
        );
  
      const topMatches =
        [...CAREERS].sort(
          function (a, b) {
            return (
              matchFor(b) -
              matchFor(a)
            );
          }
        );
  
      let html = "";
  
  
      // SAVED CAREERS
      html += `
        <div class="matches-group">
  
          <p class="quiz-eyebrow">
            SAVED CAREERS
          </p>
      `;
  
      if (
        savedCareers.length === 0
      ) {
        html += `
          <p class="empty-note">
            You haven't saved any careers yet.
          </p>
        `;
      } else {
        html += savedCareers
          .map(matchRowHTML)
          .join("");
      }
  
      html += `
        </div>
      `;
  
  
      // TOP MATCHES
      html += `
        <div class="matches-group">
  
          <p class="quiz-eyebrow">
            YOUR TOP MATCHES
          </p>
  
          <p class="matches-helper">
            Tap a career to learn more.
          </p>
      `;
  
      html += topMatches
        .map(matchRowHTML)
        .join("");
  
      html += `
        </div>
      `;
  
      matchListPhone.innerHTML =
        html;
  
  
      // MAKE CAREERS CLICKABLE
      const careerButtons =
        matchListPhone.querySelectorAll(
          ".match-link"
        );
  
      careerButtons.forEach(
        function (button) {
  
          button.addEventListener(
            "click",
            function () {
  
              const careerId =
                button.dataset.careerId;
  
              const career =
                CAREERS.find(
                  function (item) {
                    return (
                      item.id === careerId
                    );
                  }
                );
  
              if (career) {
                renderCareerDetail(
                  career
                );
              }
  
            }
          );
  
        }
      );
    }
  
  
    // =====================================================
    // CAREER DETAIL INSIDE MATCHES
    // =====================================================
  
    function renderCareerDetail(career) {
      if (!matchListPhone) {
        return;
      }
  
      const tagsHTML =
        career.tags
          .map(function (tag) {
            return `
              <span class="tag ${tag.cls}">
                ${tag.label}
              </span>
            `;
          })
          .join("");
  
      matchListPhone.innerHTML = `
  
        <div class="career-detail-header">
  
          <button
            id="btnBackToMatches"
            class="career-back"
            type="button"
            aria-label="Back to matches"
          >
            ←
          </button>
  
          <span>
            Back to Matches
          </span>
  
        </div>
  
  
        <div class="card career-detail-card">
  
          <div
            class="card-photo avatar-${career.avatar}"
          >
  
            <span class="match-badge">
              ${matchFor(career)}% match
            </span>
  
            <span class="avatar-initials">
              ${career.initials}
            </span>
  
          </div>
  
  
          <div class="card-body">
  
            <h2>
              ${career.name}
            </h2>
  
            <p class="role">
              ${career.role}
            </p>
  
            <div class="tags">
              ${tagsHTML}
            </div>
  
            <p class="quote">
              “${career.quote}”
            </p>
  
          </div>
  
        </div>
      `;
  
      const backButton =
        document.getElementById(
          "btnBackToMatches"
        );
  
      if (backButton) {
        backButton.addEventListener(
          "click",
          function () {
            renderMatches();
          }
        );
      }
    }
  
  
    // =====================================================
    // PROFILE
    // =====================================================
  
    const TAG_NAMES = {
      creative: "Creative",
      tech: "Technology",
      team: "Team-based",
      analytical: "Analytical",
      "hands-on": "Hands-on",
      people: "People-focused"
    };
  
  
    function renderProfile() {
      if (!profileBody) {
        return;
      }
  
      const topInterests =
        Object.keys(state.tagCounts)
          .sort(function (a, b) {
            return (
              state.tagCounts[b] -
              state.tagCounts[a]
            );
          })
          .slice(0, 4);
  
      const interestHTML =
        topInterests.length > 0
          ? topInterests
              .map(function (tag) {
                return `
                  <span class="chip">
                    ${TAG_NAMES[tag] || tag}
                  </span>
                `;
              })
              .join("")
          : `
            <span class="chip">
              Take the quiz to discover
              your interests
            </span>
          `;
  
      profileBody.innerHTML = `
        <div class="profile-stats">
  
          <div class="stat-box">
  
            <div class="num">
              ${state.exploredCount}
            </div>
  
            <div class="lbl">
              Careers Explored
            </div>
  
          </div>
  
  
          <div class="stat-box">
  
            <div class="num">
              ${state.saved.length}
            </div>
  
            <div class="lbl">
              Careers Saved
            </div>
  
          </div>
  
  
          <div class="stat-box">
  
            <div class="num">
              ${
                state.quizDone
                  ? "Done"
                  : "—"
              }
            </div>
  
            <div class="lbl">
              Interest Quiz
            </div>
  
          </div>
  
        </div>
  
  
        <div class="profile-section">
  
          <h4>
            Your Top Interests
          </h4>
  
          <div class="chip-row">
            ${interestHTML}
          </div>
  
        </div>
  
  
        <button
          class="retake"
          id="btnRetake"
          type="button"
        >
          Retake Interest Quiz
        </button>
      `;
  
      const retakeButton =
        document.getElementById(
          "btnRetake"
        );
  
      if (retakeButton) {
        retakeButton.addEventListener(
          "click",
          function () {
            resetQuiz();
  
            switchScreen("quiz");
          }
        );
      }
    }
  
  
    // =====================================================
    // RESET / RETAKE QUIZ
    // =====================================================
  
    function resetQuiz() {
      state.quizIndex = 0;
  
      state.quizDone = false;
  
      state.tagCounts = {};
  
      state.deck = [...CAREERS];
  
      state.saved = [];
  
      state.passed = [];
  
      state.history = [];
  
      state.exploredCount = 0;
  
      CAREERS.forEach(function (
        career
      ) {
        career.computedMatch = null;
  
        career.rawScore = 0;
      });
  
      showQuizIntro();
  
      renderInterestDashboard();
  
      renderMatches();
  
      updateButtons();
    }
  
  
    function showQuizIntro() {
      if (quizIntro) {
        quizIntro.style.display =
          "block";
      }
  
      if (quizProgress) {
        quizProgress.style.display =
          "none";
  
        quizProgress.innerHTML = "";
      }
  
      if (quizCard) {
        quizCard.style.display =
          "none";
  
        quizCard.innerHTML = "";
      }
  
      if (headerSub) {
        headerSub.textContent =
          "Let's find careers that match your interests";
      }
    }
  
  
    // =====================================================
    // INITIAL APP STATE
    // =====================================================
  
    switchScreen("quiz");
  
    showQuizIntro();
  
    renderInterestDashboard();
  
    renderMatches();
  
    updateButtons();
  
    console.log(
      "PathMatch loaded successfully."
    );
  })();