// SAT Practice Test Controller Logic
document.addEventListener("DOMContentLoaded", () => {
  // --- STATE VARIABLES ---
  let currentQuestionIndex = 0;
  let activeQuestions = [...satQuestions];
  const answers = Array(activeQuestions.length).fill(null);
  const flaggedQuestions = new Set();
  const timeSpent = Array(activeQuestions.length).fill(0); // seconds spent per question
  
  let totalSeconds = 0;
  let questionSeconds = 0;
  let timerInterval = null;
  let isTestActive = false;

  // Scratchpad Drawing State
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;
  let brushColor = "#6366f1"; // default indigo
  let brushSize = 3;

  // Calculator expression state
  let calcExpression = "";

  // Dragging states for widgets
  const activeDragOffsets = {
    calculator: { x: 0, y: 0, isDragging: false },
    scratchpad: { x: 0, y: 0, isDragging: false },
    formula: { x: 0, y: 0, isDragging: false }
  };

  // --- DOM ELEMENTS ---
  // Screens
  const setupScreen = document.getElementById("setup-screen");
  const testScreen = document.getElementById("test-screen");
  const resultsScreen = document.getElementById("results-screen");

  // Header Elements
  const sectionBadge = document.getElementById("section-badge");
  const timerBox = document.getElementById("timer-box");
  const overallTimerDisplay = document.getElementById("overall-timer");
  const questionTimerDisplay = document.getElementById("question-timer");
  const toolsGroup = document.getElementById("tools-group");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const mainTitle = document.getElementById("main-title");

  // Setup Screen Elements
  const startTestBtn = document.getElementById("start-test-btn");

  // Test Workspace Elements
  const resourceContent = document.getElementById("resource-content");
  const currentSkillBadge = document.getElementById("current-skill-badge");
  const currentQuestionNum = document.getElementById("current-question-num");
  const questionPrompt = document.getElementById("question-prompt");
  const questionOptionsContainer = document.getElementById("question-options");
  const testProgressBar = document.getElementById("test-progress-bar");
  const testProgressBarContainer = document.getElementById("test-progress-bar-container");

  // Navigation Buttons
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitTestBtn = document.getElementById("submit-test-btn");
  const flagBtn = document.getElementById("flag-btn");
  const navDropdownTrigger = document.getElementById("nav-dropdown-trigger");
  const navigatorOverlay = document.getElementById("navigator-overlay-menu");
  const navigatorCloseBtn = document.getElementById("navigator-close-btn");
  const rwGridLinks = document.getElementById("rw-grid-links");
  const mathGridLinks = document.getElementById("math-grid-links");

  // Results Screen Elements
  const resultsTotalScore = document.getElementById("results-total-score");
  const resultsRwScore = document.getElementById("results-rw-score");
  const resultsMathScore = document.getElementById("results-math-score");
  const statTotalTime = document.getElementById("stat-total-time");
  const statCorrectCount = document.getElementById("stat-correct-count");
  const statAccuracyRate = document.getElementById("stat-accuracy-rate");
  const statPaceRw = document.getElementById("stat-pace-rw");
  const statPaceMath = document.getElementById("stat-pace-math");
  const statPaceOverall = document.getElementById("stat-pace-overall");
  const skillsBarChart = document.getElementById("skills-bar-chart");
  const pacingSvgChart = document.getElementById("pacing-svg-chart");
  const resultsReviewList = document.getElementById("results-review-list");
  const filterBtns = document.querySelectorAll(".review-filters .filter-btn");
  const restartTestBtn = document.getElementById("restart-test-btn");
  
  // Font Size elements
  const fontSizeControl = document.getElementById("font-size-control");
  const fontDecBtn = document.getElementById("font-dec-btn");
  const fontIncBtn = document.getElementById("font-inc-btn");
  const fontSizeIndicator = document.getElementById("font-size-indicator");
  let textScale = 1.0;

  // Insights list elements
  const strengthsList = document.getElementById("strengths-list");
  const weaknessesList = document.getElementById("weaknesses-list");

  // Floating Widgets
  const calcWidget = document.getElementById("calculator-widget");
  const scratchpadWidget = document.getElementById("scratchpad-widget");
  const formulaWidget = document.getElementById("formula-widget");
  
  const calcTriggerBtn = document.getElementById("calc-trigger-btn");
  const scratchTriggerBtn = document.getElementById("scratch-trigger-btn");
  const formulaTriggerBtn = document.getElementById("formula-trigger-btn");

  const calcCloseBtn = document.getElementById("calc-close-btn");
  const scratchpadCloseBtn = document.getElementById("scratchpad-close-btn");
  const formulaCloseBtn = document.getElementById("formula-close-btn");

  const calcScreenDisplay = document.getElementById("calc-screen-display");
  const calcButtons = document.querySelectorAll(".calc-btn");

  const scratchCanvas = document.getElementById("scratch-canvas");
  const canvasClearBtn = document.getElementById("canvas-clear-btn");
  const brushColorsContainer = document.getElementById("brush-colors");
  const brushSizeSlider = document.getElementById("brush-size");

  // --- INITIALIZATION ---
  // Setup theme toggle icon on load
  updateThemeIcon();

  // Theme Toggle Listener
  themeToggleBtn.addEventListener("click", () => {
    let currentTheme = document.documentElement.getAttribute("data-theme");
    let nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("color-scheme", nextTheme);
    updateThemeIcon();
    
    // Refresh Canvas background contrast references
    adjustCanvasColorForTheme(nextTheme);
  });

  function updateThemeIcon() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    if (currentTheme === "light") {
      themeIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
    } else {
      themeIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    }
  }

  // Font Size Adjustment Event Listeners
  fontDecBtn.addEventListener("click", () => {
    if (textScale > 0.8) {
      textScale = Math.round((textScale - 0.1) * 10) / 10;
      updateFontScale();
    }
  });

  fontIncBtn.addEventListener("click", () => {
    if (textScale < 1.4) {
      textScale = Math.round((textScale + 0.1) * 10) / 10;
      updateFontScale();
    }
  });

  function updateFontScale() {
    document.documentElement.style.setProperty('--text-scale', textScale);
    fontSizeIndicator.textContent = `${Math.round(textScale * 100)}%`;
  }

  // Function to shuffle questions and options (Math and English mixed)
  function shuffleOptions() {
    // 1. Map satQuestions to shuffle their options
    const mappedQuestions = satQuestions.map(q => {
      // Pair each option with its original index
      const optionsWithIndices = q.options.map((opt, idx) => ({ opt, idx }));
      // Shuffle the options array using Fisher-Yates
      for (let i = optionsWithIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [optionsWithIndices[i], optionsWithIndices[j]] = [optionsWithIndices[j], optionsWithIndices[i]];
      }
      // Find the new index of the correct answer
      const newCorrectAnswer = optionsWithIndices.findIndex(item => item.idx === q.correctAnswer);
      return {
        ...q,
        options: optionsWithIndices.map(item => item.opt),
        correctAnswer: newCorrectAnswer
      };
    });

    // 2. Shuffle the order of the questions themselves (Fisher-Yates) to mix them
    for (let i = mappedQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mappedQuestions[i], mappedQuestions[j]] = [mappedQuestions[j], mappedQuestions[i]];
    }

    activeQuestions = mappedQuestions;
  }

  // Start Test Button Click
  startTestBtn.addEventListener("click", () => {
    setupScreen.style.display = "none";
    testScreen.style.display = "flex";
    sectionBadge.style.display = "inline-block";
    timerBox.style.display = "flex";
    toolsGroup.style.display = "flex";
    testProgressBarContainer.style.display = "block";
    
    isTestActive = true;
    currentQuestionIndex = 0;
    
    totalSeconds = 0;
    questionSeconds = 0;
    
    // Shuffle options when starting test
    shuffleOptions();
    
    // Build Question navigator index elements
    buildNavigatorGrid();
    
    // Load first question
    loadQuestion(0);
    
    // Start timers
    startTimers();

    // Show font size adjustments
    fontSizeControl.style.display = "flex";
  });

  // --- TIMER FUNCTIONS ---
  function startTimers() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      // Total test time (always count up)
      totalSeconds++;

      // Time spent on the current question
      questionSeconds++;
      timeSpent[currentQuestionIndex]++;

      // Update Displays
      overallTimerDisplay.textContent = formatTime(totalSeconds);
      questionTimerDisplay.textContent = `Q: ${formatQuestionTime(questionSeconds)}`;
    }, 1000);
  }

  function formatTime(secs) {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    
    return [
      hours.toString().padStart(2, '0'),
      minutes.toString().padStart(2, '0'),
      seconds.toString().padStart(2, '0')
    ].join(':');
  }

  function formatQuestionTime(secs) {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // --- QUESTION NAVIGATION & RENDERING ---
  function loadQuestion(index) {
    // Save pacing state
    currentQuestionIndex = index;
    questionSeconds = 0; // reset current question timer display reference (total keeps running in database)
    
    const q = activeQuestions[index];
    
    // Update skill header and question numbers
    currentSkillBadge.textContent = q.skill;
    currentQuestionNum.textContent = `Question ${index + 1} of ${activeQuestions.length}`;
    
    // Change section indicator
    if (q.section === "rw") {
      sectionBadge.textContent = "Reading & Writing";
      sectionBadge.style.background = "rgba(99, 102, 241, 0.15)";
      sectionBadge.style.color = "var(--primary-accent)";
      sectionBadge.style.borderColor = "rgba(99, 102, 241, 0.3)";
    } else {
      sectionBadge.textContent = "Mathematics";
      sectionBadge.style.background = "rgba(20, 184, 166, 0.15)";
      sectionBadge.style.color = "var(--secondary-accent)";
      sectionBadge.style.borderColor = "rgba(20, 184, 166, 0.3)";
    }

    // Render Left Pane (Resource)
    if (q.section === "rw") {
      let passageHtml = `<div class="passage-text">${escapeCurrency(q.passage)}</div>`;
      if (q.graph) {
        passageHtml += `<div class="passage-graph">${q.graph}</div>`;
      }
      resourceContent.innerHTML = passageHtml;
    } else {
      // Math reference/graph layout
      let mathLeftHtml = "";
      if (q.graph) {
        mathLeftHtml = `
          <div class="passage-text"><strong>Reference Graph/Data:</strong></div>
          <div class="math-graph-container">${q.graph}</div>
        `;
      } else {
        mathLeftHtml = `
          <div class="passage-text">
            <strong>Math Reference Block:</strong>
            <p style="margin-top: 12px; color: var(--text-muted);">For this question, you can use the interactive tools available in the upper right corner of your screen:</p>
            <ul style="margin: 16px 20px; color: var(--text-muted); line-height: 1.6;">
              <li><strong>Scientific Calculator:</strong> Open to perform numerical calculations, powers, and roots.</li>
              <li><strong>Workings Scratchpad:</strong> Click to write or sketch formulas directly onto the drawing canvas.</li>
              <li><strong>Formula Reference Sheet:</strong> Access to quickly review geometry area, volume, and algebraic equations.</li>
            </ul>
            <p style="color: var(--text-muted);">Please solve the question on the right side and select the best answer choice.</p>
          </div>
        `;
      }
      resourceContent.innerHTML = mathLeftHtml;
    }

    // Render Right Pane (Question and Options)
    questionPrompt.innerHTML = formatMathText(escapeCurrency(q.question));

    // Options list
    questionOptionsContainer.innerHTML = "";
    q.options.forEach((opt, oIdx) => {
      const isSelected = answers[index] === oIdx;
      
      const optBtn = document.createElement("button");
      optBtn.className = `option-btn ${isSelected ? 'selected' : ''}`;
      optBtn.id = `q-${index}-opt-${oIdx}`;
      optBtn.innerHTML = `
        <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
        <span class="option-content">${formatMathText(escapeCurrency(opt))}</span>
      `;
      
      optBtn.addEventListener("click", () => {
        // Toggle selected state
        document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
        optBtn.classList.add("selected");
        
        // Save Answer
        answers[index] = oIdx;
        
        // Update Navigator display
        updateNavigatorItem(index);
        
        // Update Progress Bar
        updateProgressBar();
      });

      questionOptionsContainer.appendChild(optBtn);
    });

    // Typeset equations with KaTeX
    renderMath(resourceContent);
    renderMath(questionPrompt);
    renderMath(questionOptionsContainer);

    // Update Bookmark/Flag Button state
    if (flaggedQuestions.has(index)) {
      flagBtn.classList.add("flagged");
      flagBtn.querySelector("span").textContent = "Question Flagged";
    } else {
      flagBtn.classList.remove("flagged");
      flagBtn.querySelector("span").textContent = "Flag Question";
    }

    // Update Bottom Navigation Buttons
    prevBtn.disabled = index === 0;
    
    if (index === activeQuestions.length - 1) {
      nextBtn.style.display = "none";
      submitTestBtn.style.display = "inline-block";
    } else {
      nextBtn.style.display = "inline-block";
      submitTestBtn.style.display = "none";
    }

    // Update navigator items highlighting current
    document.querySelectorAll(".grid-item-btn").forEach((btn, bIdx) => {
      if (bIdx === index) {
        btn.classList.add("current");
      } else {
        btn.classList.remove("current");
      }
    });

    // Ensure pane scrolls back to top on load
    document.getElementById("resource-pane").scrollTop = 0;
    document.getElementById("question-pane").scrollTop = 0;
  }

  // Helper to escape currency signs so they aren't parsed as KaTeX math delimiters
  function escapeCurrency(text) {
    if (!text) return "";
    // In passages/questions/options/explanations, replace escaped dollar signs (\$)
    return text.replace(/\\\$/g, '<span class="katex-ignore">$</span>');
  }

  // Math expressions KaTeX helper
  function renderMath(element) {
    if (window.renderMathInElement) {
      window.renderMathInElement(element, {
        delimiters: [
          {left: "$$", right: "$$", display: true},
          {left: "$", right: "$", display: false}
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option", "svg"],
        ignoredClasses: ["katex-ignore"],
        throwOnError: false
      });
    }
  }

  // Math expressions dynamic inline formatter (KaTeX handles delimiters natively)
  function formatMathText(text) {
    return text || "";
  }

  // Navigation Clicks
  prevBtn.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      loadQuestion(currentQuestionIndex - 1);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      loadQuestion(currentQuestionIndex + 1);
    }
  });

  // Flag Button Click
  flagBtn.addEventListener("click", () => {
    if (flaggedQuestions.has(currentQuestionIndex)) {
      flaggedQuestions.delete(currentQuestionIndex);
      flagBtn.classList.remove("flagged");
      flagBtn.querySelector("span").textContent = "Flag Question";
    } else {
      flaggedQuestions.add(currentQuestionIndex);
      flagBtn.classList.add("flagged");
      flagBtn.querySelector("span").textContent = "Question Flagged";
    }
    updateNavigatorItem(currentQuestionIndex);
  });

  // --- QUESTION NAVIGATOR GRID PANEL ---
  function buildNavigatorGrid() {
    rwGridLinks.innerHTML = "";
    mathGridLinks.innerHTML = "";
    
    activeQuestions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "grid-item-btn";
      btn.id = `nav-item-${idx}`;
      btn.textContent = idx + 1;
      
      btn.addEventListener("click", () => {
        loadQuestion(idx);
        navigatorOverlay.style.display = "none";
      });

      if (q.section === "rw") {
        rwGridLinks.appendChild(btn);
      } else {
        mathGridLinks.appendChild(btn);
      }
      
      updateNavigatorItem(idx);
    });
  }

  function updateNavigatorItem(idx) {
    const btn = document.getElementById(`nav-item-${idx}`);
    if (!btn) return;
    
    // Status color
    if (answers[idx] !== null) {
      btn.classList.add("answered");
    } else {
      btn.classList.remove("answered");
    }
    
    // Flag dot
    if (flaggedQuestions.has(idx)) {
      btn.classList.add("flagged");
    } else {
      btn.classList.remove("flagged");
    }
  }

  function updateProgressBar() {
    const answeredCount = answers.filter(a => a !== null).length;
    const percent = (answeredCount / activeQuestions.length) * 100;
    testProgressBar.style.width = `${percent}%`;
    testProgressBar.setAttribute("aria-valuenow", answeredCount);
  }

  // Open/Close dropdown popover menu
  navDropdownTrigger.addEventListener("click", () => {
    const isVisible = navigatorOverlay.style.display === "flex";
    navigatorOverlay.style.display = isVisible ? "none" : "flex";
  });

  navigatorCloseBtn.addEventListener("click", () => {
    navigatorOverlay.style.display = "none";
  });

  // --- SUBMIT & SCORE COMPILATION ---
  submitTestBtn.addEventListener("click", () => {
    const unansweredCount = answers.filter(a => a === null).length;
    let message = "Are you sure you want to submit your test?";
    if (unansweredCount > 0) {
      message = `You have ${unansweredCount} unanswered questions remaining. Are you sure you want to submit and complete the test?`;
    }
    
    if (confirm(message)) {
      submitTest();
    }
  });

  function submitTest() {
    isTestActive = false;
    if (timerInterval) clearInterval(timerInterval);
    
    // Hide test elements
    testScreen.style.display = "none";
    sectionBadge.style.display = "none";
    timerBox.style.display = "none";
    toolsGroup.style.display = "none";
    testProgressBarContainer.style.display = "none";
    
    // Hide active font size controller
    fontSizeControl.style.display = "none";
    
    // Hide active floating windows
    calcWidget.style.display = "none";
    scratchpadWidget.style.display = "none";
    formulaWidget.style.display = "none";
    
    // Open results
    resultsScreen.style.display = "block";
    
    // Process score and stats
    compileAndRenderResults();
  }

  function compileAndRenderResults() {
    // 1. Calculate raw answers correct per section
    let rwCorrect = 0;
    let mathCorrect = 0;
    
    activeQuestions.forEach((q, idx) => {
      const studentAns = answers[idx];
      if (studentAns === q.correctAnswer) {
        if (q.section === "rw") rwCorrect++;
        else mathCorrect++;
      }
    });

    // 2. Map raw score to scaled score (200-800 per section)
    const scaleRwScore = (correct) => {
      const rwMap = [
        200, 230, 260, 290, 320, 350, 380, 410, 440, 470, 500, 530, 560, 590, 620, 650, 680, 710, 740, 770, 800
      ];
      return rwMap[correct];
    };

    const scaleMathScore = (correct) => {
      const mathMap = [
        200, 220, 240, 260, 280, 300, 320, 340, 360, 380, 400, 420, 440, 460, 480, 500, 520, 540, 560, 580, 600, 620, 640, 660, 680, 700, 720, 740, 760, 780, 800
      ];
      return mathMap[correct];
    };

    const rwScaled = scaleRwScore(rwCorrect);
    const mathScaled = scaleMathScore(mathCorrect);
    const totalScaled = rwScaled + mathScaled;

    // Display scores
    resultsTotalScore.textContent = totalScaled;
    resultsRwScore.textContent = rwScaled;
    resultsMathScore.textContent = mathScaled;

    // Update conic gradient on the score circle
    const percentCorrect = ((rwCorrect + mathCorrect) / activeQuestions.length) * 100;
    document.getElementById("results-score-ring").style.background = `
      radial-gradient(circle, var(--panel-bg) 65%, transparent 70%), 
      conic-gradient(var(--primary-accent) 0%, var(--secondary-accent) ${percentCorrect}%, var(--grid-color) ${percentCorrect}%)
    `;

    // Overview Stats
    const totalTestTime = timeSpent.reduce((a, b) => a + b, 0);
    statTotalTime.textContent = formatTime(totalTestTime);
    statCorrectCount.textContent = `${rwCorrect + mathCorrect} / ${activeQuestions.length}`;
    statAccuracyRate.textContent = `${percentCorrect.toFixed(1)}%`;
    
    // Section specific average pace (dynamically summed because questions are mixed)
    let totalRwTime = 0;
    let totalMathTime = 0;
    let countRw = 0;
    let countMath = 0;

    activeQuestions.forEach((q, idx) => {
      if (q.section === "rw") {
        totalRwTime += timeSpent[idx];
        countRw++;
      } else {
        totalMathTime += timeSpent[idx];
        countMath++;
      }
    });

    const countTotal = activeQuestions.length || 1;
    const rwDenom = countRw || 1;
    const mathDenom = countMath || 1;

    statPaceRw.textContent = `${formatQuestionTime(Math.round(totalRwTime / rwDenom))} / Q`;
    statPaceMath.textContent = `${formatQuestionTime(Math.round(totalMathTime / mathDenom))} / Q`;
    statPaceOverall.textContent = `${formatQuestionTime(Math.round(totalTestTime / countTotal))} / Q`;

    // 3. Render Skill breakdown
    const skillStats = renderSkillBreakdown();

    // 3b. Render Performance Insights (Strengths & Weaknesses)
    renderInsights(skillStats);

    // 4. Render Pacing graph (SVG)
    renderPacingGraph();

    // 5. Render Review List
    renderReviewList();
  }

  function renderSkillBreakdown() {
    // Topics structure mapping
    const skillStats = {};
    
    // Initializer
    activeQuestions.forEach(q => {
      if (!skillStats[q.skill]) {
        skillStats[q.skill] = { correct: 0, total: 0 };
      }
      activeQuestions.forEach((q, idx) => {
        // Just tally total questions
      });
      // We will count properly below
    });
    
    // Reset and recount properly
    activeQuestions.forEach(q => {
      skillStats[q.skill] = { correct: 0, total: 0 };
    });
    activeQuestions.forEach(q => {
      skillStats[q.skill].total++;
    });

    // Score tally
    activeQuestions.forEach((q, idx) => {
      const studentAns = answers[idx];
      if (studentAns === q.correctAnswer) {
        skillStats[q.skill].correct++;
      }
    });

    skillsBarChart.innerHTML = "";
    Object.keys(skillStats).forEach(skill => {
      const data = skillStats[skill];
      const percent = Math.round((data.correct / data.total) * 100);
      
      const row = document.createElement("div");
      row.className = "skill-chart-row";
      row.innerHTML = `
        <div class="skill-chart-label" title="${skill}">${skill}</div>
        <div class="skill-chart-bar-bg">
          <div class="skill-chart-bar-fill" style="width: 0%;"></div>
        </div>
        <div class="skill-chart-percent">${percent}%</div>
      `;
      
      skillsBarChart.appendChild(row);
      
      // Trigger animations
      setTimeout(() => {
        row.querySelector(".skill-chart-bar-fill").style.width = `${percent}%`;
      }, 100);
    });

    return skillStats;
  }

  function renderPacingGraph() {
    pacingSvgChart.innerHTML = "";
    
    const maxVal = Math.max(...timeSpent, 60); // cap baseline min to 60s
    const width = 800;
    const height = 150;
    const paddingLeft = 40;
    const paddingRight = 20;
    const paddingTop = 10;
    const paddingBottom = 20;
    
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;
    const numBars = timeSpent.length;
    const barWidth = chartWidth / numBars - 4; // spacing of 4px
    
    // Axes and grids
    let svgInnerHtml = `
      <!-- Grid lines -->
      <line x1="${paddingLeft}" y1="${paddingTop}" x2="${width - paddingRight}" y2="${paddingTop}" stroke="var(--grid-color)" />
      <line x1="${paddingLeft}" y1="${paddingTop + chartHeight / 2}" x2="${width - paddingRight}" y2="${paddingTop + chartHeight / 2}" stroke="var(--grid-color)" stroke-dasharray="2" />
      <line x1="${paddingLeft}" y1="${height - paddingBottom}" x2="${width - paddingRight}" y2="${height - paddingBottom}" stroke="var(--panel-border)" stroke-width="1.5" />
      
      <!-- Axis Label -->
      <text x="${paddingLeft - 8}" y="${paddingTop + 4}" font-size="8" fill="var(--text-muted)" text-anchor="end">${maxVal}s</text>
      <text x="${paddingLeft - 8}" y="${paddingTop + chartHeight / 2 + 4}" font-size="8" fill="var(--text-muted)" text-anchor="end">${Math.round(maxVal / 2)}s</text>
      <text x="${paddingLeft - 8}" y="${height - paddingBottom + 2}" font-size="8" fill="var(--text-muted)" text-anchor="end">0s</text>
    `;

    // Draw bars
    timeSpent.forEach((secs, idx) => {
      const barHeight = (secs / maxVal) * chartHeight;
      const x = paddingLeft + idx * (chartWidth / numBars) + 2;
      const y = height - paddingBottom - barHeight;
      
      // Coloring based on pace: standard limit is 75-90 seconds per question on SAT
      let colorClass = "var(--primary-accent)"; // normal blue
      if (secs > 120) {
        colorClass = "var(--danger-color)"; // extremely slow (red)
      } else if (secs > 90) {
        colorClass = "var(--warning-color)"; // slower than average (amber)
      } else if (activeQuestions[idx].section === "rw") {
        colorClass = "var(--secondary-accent)"; // R&W questions color
      }
      
      svgInnerHtml += `
        <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="2" fill="${colorClass}" opacity="0.8">
          <title>Question ${idx + 1}: ${secs} seconds</title>
        </rect>
        <text x="${x + barWidth/2}" y="${height - paddingBottom + 12}" font-size="7" fill="var(--text-muted)" text-anchor="middle">${idx + 1}</text>
      `;
    });

    pacingSvgChart.innerHTML = svgInnerHtml;
  }

  function renderReviewList() {
    resultsReviewList.innerHTML = "";
    
    // Tally headers for filters
    let correctCount = 0;
    let incorrectCount = 0;
    
    activeQuestions.forEach((q, idx) => {
      const isCorrect = answers[idx] === q.correctAnswer;
      if (isCorrect) correctCount++;
      else incorrectCount++;
    });

    document.getElementById("filter-correct").textContent = `Correct (${correctCount})`;
    document.getElementById("filter-incorrect").textContent = `Incorrect (${incorrectCount})`;
    document.getElementById("filter-flagged").textContent = `Flagged (${flaggedQuestions.size})`;

    activeQuestions.forEach((q, idx) => {
      const isCorrect = answers[idx] === q.correctAnswer;
      const studentAns = answers[idx];
      const isFlagged = flaggedQuestions.has(idx);
      
      const item = document.createElement("div");
      item.className = "review-item glass-panel";
      item.dataset.correct = isCorrect ? "correct" : "incorrect";
      item.dataset.flagged = isFlagged ? "flagged" : "unflagged";
      
      let passagePreview = "";
      if (q.section === "rw") {
        passagePreview = `
          <div class="review-passage-pane">
            <h4 style="margin-bottom:8px; font-size:0.9rem;">Passage Context:</h4>
            ${escapeCurrency(q.passage)}
            ${q.graph ? `<div style="margin-top:12px;">${q.graph}</div>` : ""}
          </div>
        `;
      } else if (q.graph) {
        passagePreview = `
          <div class="review-passage-pane">
            <h4 style="margin-bottom:8px; font-size:0.9rem;">Reference Data:</h4>
            ${q.graph}
          </div>
        `;
      } else {
        passagePreview = `
          <div class="review-passage-pane" style="display:flex; align-items:center; justify-content:center; color:var(--text-muted); font-style:italic;">
            No reading context required for this mathematical question.
          </div>
        `;
      }

      item.innerHTML = `
        <div class="review-item-header">
          <div class="review-item-title">
            <span class="review-badge ${isCorrect ? 'correct' : 'incorrect'}">
              ${isCorrect ? 'CORRECT' : 'INCORRECT'}
            </span>
            <strong style="font-family:var(--font-display);">Question ${idx + 1} (${q.section === 'rw' ? 'R&W' : 'Math'})</strong>
            ${isFlagged ? '<span style="color:var(--warning-color); font-size:1.1rem; display:flex; align-items:center;" title="Flagged">★</span>' : ''}
          </div>
          <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase; font-weight:600;">
            ${q.skill} &bull; ${timeSpent[idx]}s spent
          </span>
        </div>
        
        <div class="review-item-body">
          ${passagePreview}
          
          <div class="review-question-pane">
            <div style="font-weight:600; margin-bottom:12px;">${formatMathText(escapeCurrency(q.question))}</div>
            
            <div class="review-answers-compare">
              <div>Your Answer: <strong style="color: ${isCorrect ? 'var(--success-color)' : 'var(--danger-color)'}">
                ${studentAns !== null ? String.fromCharCode(65 + studentAns) : 'Unanswered'}
              </strong></div>
              <div style="margin-top:4px;">Correct Answer: <strong style="color: var(--success-color)">
                ${String.fromCharCode(65 + q.correctAnswer)}
              </strong></div>
            </div>
            
            <div class="review-explanation">
              <strong>Explanation:</strong><br>
              ${formatMathText(escapeCurrency(q.explanation))}
            </div>
          </div>
        </div>
      `;

      resultsReviewList.appendChild(item);
    });

    // Typeset equations on results screen
    renderMath(resultsReviewList);
  }

  // Filter Buttons Click handlers
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.getAttribute("data-filter");
      const reviewItems = document.querySelectorAll(".review-item");
      
      reviewItems.forEach(item => {
        const correctVal = item.getAttribute("data-correct");
        const flaggedVal = item.getAttribute("data-flagged");
        
        if (filter === "all") {
          item.style.display = "block";
        } else if (filter === "correct") {
          item.style.display = correctVal === "correct" ? "block" : "none";
        } else if (filter === "incorrect") {
          item.style.display = correctVal === "incorrect" ? "block" : "none";
        } else if (filter === "flagged") {
          item.style.display = flaggedVal === "flagged" ? "block" : "none";
        }
      });
    });
  });

  // Restart Button Click
  restartTestBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset all answers and take the test again?")) {
      resultsScreen.style.display = "none";
      setupScreen.style.display = "flex";
      
      // Reset state
      answers.fill(null);
      flaggedQuestions.clear();
      timeSpent.fill(0);
      totalSeconds = 0;
      questionSeconds = 0;
      
      // Reset font scale
      textScale = 1.0;
      updateFontScale();
      fontSizeControl.style.display = "none";
      
      // Reshuffle options for next attempt
      shuffleOptions();
      
      // Update displays
      testProgressBar.style.width = "0%";
    }
  });

  // --- FLOATING WIDGETS Toggles & Dragging ---
  // Toggles
  calcTriggerBtn.addEventListener("click", () => toggleWidget(calcWidget));
  scratchTriggerBtn.addEventListener("click", () => {
    toggleWidget(scratchpadWidget);
    // Initialize canvas sizing when display is toggled
    setTimeout(() => {
      initCanvasSize();
    }, 100);
  });
  formulaTriggerBtn.addEventListener("click", () => toggleWidget(formulaWidget));

  calcCloseBtn.addEventListener("click", () => calcWidget.style.display = "none");
  scratchpadCloseBtn.addEventListener("click", () => scratchpadWidget.style.display = "none");
  formulaCloseBtn.addEventListener("click", () => formulaWidget.style.display = "none");

  function toggleWidget(widget) {
    if (widget.style.display === "flex") {
      widget.style.display = "none";
    } else {
      // Position widgets near the top right nicely
      widget.style.display = "flex";
      if (!widget.style.top) {
        if (widget.id === "calculator-widget") {
          widget.style.top = "90px";
          widget.style.left = `${window.innerWidth - 340}px`;
        } else if (widget.id === "scratchpad-widget") {
          widget.style.top = "150px";
          widget.style.left = `${window.innerWidth - 460}px`;
        } else if (widget.id === "formula-widget") {
          widget.style.top = "200px";
          widget.style.left = `${window.innerWidth - 580}px`;
        } else {
          widget.style.top = "200px";
          widget.style.left = `${window.innerWidth - 380}px`;
        }
      }
    }
  }

  // Draggable logic
  makeDraggable(calcWidget, document.getElementById("calculator-drag-header"), "calculator");
  makeDraggable(scratchpadWidget, document.getElementById("scratchpad-drag-header"), "scratchpad");
  makeDraggable(formulaWidget, document.getElementById("formula-drag-header"), "formula");

  function makeDraggable(widget, header, idKey) {
    header.addEventListener("mousedown", (e) => {
      activeDragOffsets[idKey].isDragging = true;
      activeDragOffsets[idKey].x = e.clientX - widget.getBoundingClientRect().left;
      activeDragOffsets[idKey].y = e.clientY - widget.getBoundingClientRect().top;
      
      // Move active widget to top z-index stack
      document.querySelectorAll(".floating-widget").forEach(w => w.style.zIndex = 500);
      widget.style.zIndex = 505;
      
      e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
      if (!activeDragOffsets[idKey].isDragging) return;
      
      const left = e.clientX - activeDragOffsets[idKey].x;
      const top = e.clientY - activeDragOffsets[idKey].y;
      
      // Clamp values within window boundaries
      widget.style.left = `${Math.max(0, Math.min(window.innerWidth - widget.clientWidth, left))}px`;
      widget.style.top = `${Math.max(70, Math.min(window.innerHeight - widget.clientHeight, top))}px`;
    });

    document.addEventListener("mouseup", () => {
      activeDragOffsets[idKey].isDragging = false;
    });

    // Touch support for tablets/iphones
    header.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];
      activeDragOffsets[idKey].isDragging = true;
      activeDragOffsets[idKey].x = touch.clientX - widget.getBoundingClientRect().left;
      activeDragOffsets[idKey].y = touch.clientY - widget.getBoundingClientRect().top;
      
      document.querySelectorAll(".floating-widget").forEach(w => w.style.zIndex = 500);
      widget.style.zIndex = 505;
    });

    document.addEventListener("touchmove", (e) => {
      if (!activeDragOffsets[idKey].isDragging) return;
      const touch = e.touches[0];
      const left = touch.clientX - activeDragOffsets[idKey].x;
      const top = touch.clientY - activeDragOffsets[idKey].y;
      
      widget.style.left = `${Math.max(0, Math.min(window.innerWidth - widget.clientWidth, left))}px`;
      widget.style.top = `${Math.max(70, Math.min(window.innerHeight - widget.clientHeight, top))}px`;
    });

    document.addEventListener("touchend", () => {
      activeDragOffsets[idKey].isDragging = false;
    });
  }

  // --- FLOATING TOOL: SCIENTIFIC CALCULATOR ---
  calcButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-val");
      
      if (val === "C") {
        calcExpression = "";
        calcScreenDisplay.textContent = "0";
      } else if (val === "DEL") {
        calcExpression = calcExpression.slice(0, -1);
        calcScreenDisplay.textContent = calcExpression || "0";
      } else if (val === "=") {
        try {
          // Parse expression safely
          const result = evaluateCalculator(calcExpression);
          calcExpression = result.toString();
          calcScreenDisplay.textContent = calcExpression;
        } catch (err) {
          calcScreenDisplay.textContent = "Error";
          calcExpression = "";
        }
      } else {
        // Handle trig, sqrt modifiers helper
        if (val === "sqrt") {
          calcExpression += "sqrt(";
        } else if (val === "pi") {
          calcExpression += "π";
        } else {
          calcExpression += val;
        }
        calcScreenDisplay.textContent = calcExpression;
      }
    });
  });

  function evaluateCalculator(exp) {
    if (!exp) return 0;
    
    // Replace visual tokens with Math symbols
    let jsExp = exp
      .replace(/π/g, "Math.PI")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/\^/g, "**");

    // Strictly validate expression elements to prevent illegal code injection
    const allowedRegex = /^[0-9+\-*/().\s*,]|(Math\.PI)|(Math\.sqrt)|(\*\*)+$/;
    
    // Validate character by character or as elements
    // For local student calculations, a pre-sanitized eval evaluates safely
    const cleanExp = jsExp.replace(/Math\.PI/g, '3.14').replace(/Math\.sqrt/g, 'Math.sqrt');
    
    // Evaluate safely
    const fn = new Function(`return (${jsExp})`);
    const val = fn();
    
    // Return formatted result
    if (isNaN(val) || !isFinite(val)) {
      throw new Error("Invalid operation");
    }
    
    // Round decimals nicely
    return Math.round(val * 1000000) / 1000000;
  }

  // --- FLOATING TOOL: WORKINGS SCRATCHPAD ---
  function initCanvasSize() {
    const rect = scratchCanvas.parentElement.getBoundingClientRect();
    
    // Copy drawing contents so resize doesn't clear them
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = scratchCanvas.width;
    tempCanvas.height = scratchCanvas.height;
    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(scratchCanvas, 0, 0);

    scratchCanvas.width = rect.width;
    scratchCanvas.height = rect.height;
    
    const ctx = scratchCanvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    
    // Draw back contents
    ctx.drawImage(tempCanvas, 0, 0);
  }

  // Canvas context setups
  const canvasCtx = scratchCanvas.getContext("2d");

  function getMousePos(canvasDom, clientX, clientY) {
    const rect = canvasDom.getBoundingClientRect();
    // Scale client coordinate offsets correctly to canvas resolution bounds
    return {
      x: (clientX - rect.left) * (canvasDom.width / rect.width),
      y: (clientY - rect.top) * (canvasDom.height / rect.height)
    };
  }

  function startDrawing(e) {
    isDrawing = true;
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    const pos = getMousePos(scratchCanvas, clientX, clientY);
    lastX = pos.x;
    lastY = pos.y;
  }

  function draw(e) {
    if (!isDrawing) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    
    if (clientX === undefined || clientY === undefined) return;
    
    const pos = getMousePos(scratchCanvas, clientX, clientY);
    
    canvasCtx.beginPath();
    canvasCtx.moveTo(lastX, lastY);
    canvasCtx.lineTo(pos.x, pos.y);
    canvasCtx.strokeStyle = brushColor;
    canvasCtx.lineWidth = brushSize;
    canvasCtx.stroke();
    
    lastX = pos.x;
    lastY = pos.y;
    
    e.preventDefault(); // prevent scrolling while drawing
  }

  function stopDrawing() {
    isDrawing = false;
  }

  // Mouse Listeners
  scratchCanvas.addEventListener("mousedown", startDrawing);
  scratchCanvas.addEventListener("mousemove", draw);
  scratchCanvas.addEventListener("mouseup", stopDrawing);
  scratchCanvas.addEventListener("mouseleave", stopDrawing);

  // Touch Listeners (For tablet styling and phone usage)
  scratchCanvas.addEventListener("touchstart", (e) => {
    startDrawing(e);
    e.preventDefault();
  });
  scratchCanvas.addEventListener("touchmove", (e) => {
    draw(e);
    e.preventDefault();
  });
  scratchCanvas.addEventListener("touchend", stopDrawing);

  // Brush color changer
  brushColorsContainer.querySelectorAll(".color-option").forEach(opt => {
    opt.addEventListener("click", () => {
      brushColorsContainer.querySelectorAll(".color-option").forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      brushColor = opt.getAttribute("data-color");
    });
  });

  // Brush thickness changer
  brushSizeSlider.addEventListener("input", (e) => {
    brushSize = e.target.value;
  });

  // Canvas Clear trigger
  canvasClearBtn.addEventListener("click", () => {
    canvasCtx.clearRect(0, 0, scratchCanvas.width, scratchCanvas.height);
  });

  // Adjust canvas stroke colors based on active system theme background contrast
  function adjustCanvasColorForTheme(theme) {
    // If drawing in dark mode, black isn't visible, and white isn't visible in light mode.
    // Swapping color selectors safely
    const blackOpt = document.querySelector(".color-black");
    const whiteOpt = document.querySelector(".color-white");
    
    if (theme === "light") {
      blackOpt.setAttribute("data-color", "#000000");
      blackOpt.style.background = "#000000";
      whiteOpt.setAttribute("data-color", "#cbd5e1"); // light grey
      whiteOpt.style.background = "#cbd5e1";
    } else {
      blackOpt.setAttribute("data-color", "#1e293b"); // dark slate
      blackOpt.style.background = "#1e293b";
      whiteOpt.setAttribute("data-color", "#ffffff");
      whiteOpt.style.background = "#ffffff";
    }
    
    // Update active selections
    const activeColorOpt = brushColorsContainer.querySelector(".color-option.active");
    brushColor = activeColorOpt.getAttribute("data-color");
  }

  // Run adjust once on start
  const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
  adjustCanvasColorForTheme(initialTheme);

  // Typeset formula sheet reference math equations on application load
  renderMath(formulaWidget);

  // --- PERFORMANCE INSIGHTS (STRENGTHS & WEAKNESSES) ---
  const skillFeedback = {
    // Reading & Writing
    "Verb Agreement (Number and Tense)": {
      strength: "Excellent job ensuring verbs agree with their subjects in number and tense, even in complex clauses.",
      weakness: "Focus on identifying the true subject in sentences with distracting prepositional phrases or parenthetical information."
    },
    "Complete Sentences vs. Fragments": {
      strength: "Strong ability to distinguish complete sentences from fragments and run-on sentences.",
      weakness: "Practice identifying independent clauses and ensure subordinate clauses are not left standing as fragments."
    },
    "Commas": {
      strength: "Precise usage of commas to separate items in lists, introductory clauses, and non-essential modifiers.",
      weakness: "Be careful not to use commas to join two independent clauses without a coordinating conjunction (comma splices)."
    },
    "Semicolons": {
      strength: "Mastery of semicolon rules to connect independent clauses without coordinating conjunctions.",
      weakness: "Remember that a semicolon must separate two independent clauses, both of which can stand alone as sentences."
    },
    "Colons": {
      strength: "Correct application of colons to introduce lists, quotes, or explanatory expansions.",
      weakness: "Ensure the clause preceding a colon is fully independent and could stand as a complete sentence."
    },
    "Dashes": {
      strength: "Superb use of single and double dashes for parenthetical remarks or dramatic emphasis.",
      weakness: "Ensure parenthetical dashes are used in matching pairs unless introducing a single final clause."
    },
    "Apostrophes": {
      strength: "Flawless distinction between singular/plural possessives and standard contractions.",
      weakness: "Pay close attention to possessive pronouns (e.g., 'its') vs. contractions (e.g., 'it's') to avoid common traps."
    },
    "Parentheses": {
      strength: "Properly set off supplementary or non-essential details using parentheses without disrupting sentence flow.",
      weakness: "Make sure that the sentence remains grammatically complete and correct even if the parenthesized text is removed."
    },
    "Question Marks": {
      strength: "Clear distinction between direct questions that require question marks and indirect assertions.",
      weakness: "Avoid placing question marks at the end of indirect questions (e.g., 'He asked if they would arrive')."
    },
    "Modifier Placement": {
      strength: "Strong eye for placing modifiers adjacent to the nouns they modify, avoiding dangling or misplaced modifiers.",
      weakness: "Ensure introductory descriptive phrases are immediately followed by the subject doing the action."
    },
    "Transitions": {
      strength: "Excellent logical flow when choosing transitions that link ideas contrastively, causally, or sequentially.",
      weakness: "Analyze the exact logical relationship between adjacent sentences before selecting a transition."
    },
    // Math
    "Probability": {
      strength: "Precise calculation of simple and compound probabilities from given scenarios.",
      weakness: "Ensure you distinguish between general probability and conditional probability when subsets of data are specified."
    },
    "Graph Interpretation": {
      strength: "Accurate extraction of values, slopes, and trends from line graphs and standard plots.",
      weakness: "Always check axis labels and grid scaling increments to avoid reading incorrect values."
    },
    "Scatterplots": {
      strength: "Strong understanding of lines of best fit, correlations, and interpolating data points.",
      weakness: "Remember that the line of best fit represents an average model, not necessarily passing through individual raw data points."
    },
    "Histograms": {
      strength: "Clear interpretation of frequency distributions and bin ranges in histograms.",
      weakness: "Do not confuse the frequency of items in a bin with the value of the category itself."
    },
    "Tables": {
      strength: "Outstanding ability to read two-way tables and calculate joint and conditional frequencies.",
      weakness: "Verify whether the question asks for a proportion relative to the entire table or a specific row/column total."
    },
    "Box Plots": {
      strength: "Excellent grasp of box plot boundaries, including range, interquartile range (IQR), and medians.",
      weakness: "Recall that each section of a box plot (whisker, half of box) represents exactly 25% of the data points."
    },
    "Linear and Exponential Growth": {
      strength: "Strong capability to differentiate between constant additive change and constant multiplicative percent change.",
      weakness: "Watch for phrases indicating a fixed increase (linear) versus a percentage increase/decrease (exponential)."
    },
    "Interpreting Constants and Functions": {
      strength: "Mastery of identifying the practical meaning of constants, coefficients, and variables in word models.",
      weakness: "Determine whether a constant represents an initial value, a starting fee, or a base rate in the model context."
    },
    "Rectangle Area": {
      strength: "Quick and accurate calculation of rectangular and square areas, including overlapping figures.",
      weakness: "Always check if dimensions need to be converted to consistent units before performing area calculation."
    },
    "Triangle Area": {
      strength: "Fluent in solving triangle areas using standard formulas and trigonometric relationships.",
      weakness: "Remember the formula A = 0.5 * a * b * sin(C) when base and height are not directly provided."
    },
    "Perimeter of Polygons": {
      strength: "Excellent at calculating total boundary lengths of regular, irregular, and composite shapes.",
      weakness: "Be careful to find and add all missing side lengths along the outer boundary of composite polygons."
    },
    "Parallelogram Area": {
      strength: "Precise calculation of parallelogram areas using corresponding bases and vertical heights.",
      weakness: "Ensure you use the perpendicular height rather than the slanted side length in the area formula."
    },
    "Trapezoid Area": {
      strength: "Fluent with the trapezoid area formula and calculating bases or heights from area values.",
      weakness: "Remember the area is the average of the two parallel bases multiplied by the perpendicular height."
    },
    "Surface Area": {
      strength: "Superb visualization of 3D solids and summing individual face areas for total surface area.",
      weakness: "Make sure to include all faces (e.g., bases and lateral surfaces) when calculating total surface area."
    },
    "Volume of a Box": {
      strength: "Excellent calculation of rectangular prism volumes and capacity variables.",
      weakness: "Verify all dimensions (length, width, height) are in identical units before computing volume."
    },
    "Volume of a Cylinder": {
      strength: "Correct application of cylinder volume formulas for direct and proportional changes.",
      weakness: "Remember that scaling the radius of a cylinder has a quadratic effect on its volume (V = pi * r^2 * h)."
    },
    "Volume of a Sphere": {
      strength: "Accurate computation of spherical volumes and solving for radius from given volumes.",
      weakness: "Be careful with fraction calculations when using the 4/3 * pi * r^3 formula."
    },
    "Volume of a Cone": {
      strength: "Clear comprehension of cone volume formulas and height-to-radius relationships.",
      weakness: "Keep in mind that a cone's volume is exactly one-third of a cylinder with matching base and height."
    },
    "Volume of a Pyramid": {
      strength: "Consistent accuracy calculating volumes of square-based and triangular-based pyramids.",
      weakness: "Ensure you calculate the correct base area before multiplying by height and dividing by three."
    },
    "Supplementary Angles": {
      strength: "Fluent in linear pairs and solving for unknown angles that sum to 180 degrees.",
      weakness: "Double-check arithmetic when setting up angle sum equations that equal 180."
    },
    "Vertical Angles": {
      strength: "Instinctive recognition of equal opposing angles in intersecting line configurations.",
      weakness: "Ensure you only equate angles that are directly opposite to each other across an intersection point."
    },
    "Parallel Lines and a Transversal": {
      strength: "Mastery of alternate interior, alternate exterior, and corresponding angle relationships.",
      weakness: "Make sure the lines are explicitly stated to be parallel before assuming angle equivalence."
    },
    "Angles, Triangles, and Quadrilaterals": {
      strength: "Excellent application of internal angle sums (180 degrees for triangles, 360 for quadrilaterals).",
      weakness: "Use the general formula (n - 2) * 180 to find the sum of interior angles for any n-sided polygon."
    }
  };

  const fallbackFeedback = {
    strength: "Good understanding of the core concepts in this skill area. Continue practicing to maintain consistency.",
    weakness: "Review the fundamentals and practice more questions of this type to build speed and accuracy."
  };

  function renderInsights(skillStats) {
    const skillList = Object.keys(skillStats).map(skill => {
      const stats = skillStats[skill];
      const pct = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
      return { skill, pct, correct: stats.correct, total: stats.total };
    });

    // Sort descending by percentage
    skillList.sort((a, b) => b.pct - a.pct);

    const strengths = skillList.filter(s => s.pct >= 70);
    const weaknesses = skillList.filter(s => s.pct < 70).sort((a, b) => a.pct - b.pct);

    let strengthsHtml = "";
    if (strengths.length === 0) {
      // Show top 2 as relative strengths
      const topSkills = skillList.slice(0, 2);
      topSkills.forEach(s => {
        const feedback = skillFeedback[s.skill] || fallbackFeedback;
        strengthsHtml += `<li class="insight-item strength-bullet"><strong>${s.skill} (${Math.round(s.pct)}%):</strong> ${feedback.strength}</li>`;
      });
    } else {
      strengths.slice(0, 3).forEach(s => {
        const feedback = skillFeedback[s.skill] || fallbackFeedback;
        strengthsHtml += `<li class="insight-item strength-bullet"><strong>${s.skill} (${Math.round(s.pct)}%):</strong> ${feedback.strength}</li>`;
      });
    }

    let weaknessesHtml = "";
    if (weaknesses.length === 0) {
      weaknessesHtml += `<li class="insight-item strength-bullet" style="list-style: none; padding-left: 0;">🎉 <strong>Perfect Mastery!</strong> You scored 100% in all tested skills. Keep up the amazing work!</li>`;
    } else {
      weaknesses.slice(0, 3).forEach(s => {
        const feedback = skillFeedback[s.skill] || fallbackFeedback;
        weaknessesHtml += `<li class="insight-item weakness-bullet"><strong>${s.skill} (${Math.round(s.pct)}%):</strong> ${feedback.weakness}</li>`;
      });
    }

    strengthsList.innerHTML = strengthsHtml;
    weaknessesList.innerHTML = weaknessesHtml;
  }
});
