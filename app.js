const professions = [
  {
    name: 'Frontend-разработчик',
    icon: '⌘',
    description: 'Создаёт интерфейсы сайтов и приложений, превращая дизайн и идеи в работающий продукт.',
    interests: ['tech', 'creative'],
    subjects: ['informatics', 'math', 'physics'],
    tasks: ['build', 'visual', 'analyze'],
    workstyles: ['focus', 'mix'],
    labels: ['Информатика', 'Математика', 'Физика'],
  },
  {
    name: 'UX/UI-дизайнер',
    icon: '✳',
    description: 'Продумывает, как цифровой продукт выглядит и насколько удобно им пользоваться.',
    interests: ['creative', 'tech', 'people'],
    subjects: ['art', 'informatics', 'language'],
    tasks: ['visual', 'research'],
    workstyles: ['mix', 'team'],
    labels: ['Искусство', 'Информатика', 'Русский язык'],
  },
  {
    name: 'Аналитик данных',
    icon: '⌕',
    description: 'Изучает данные, замечает закономерности и помогает принимать решения на основе фактов.',
    interests: ['science', 'tech', 'business'],
    subjects: ['math', 'informatics', 'physics'],
    tasks: ['analyze', 'research'],
    workstyles: ['focus', 'mix'],
    labels: ['Математика', 'Информатика', 'Физика'],
  },
  {
    name: 'Менеджер проектов',
    icon: '↗',
    description: 'Помогает команде двигаться к общей цели, планирует сроки и координирует задачи.',
    interests: ['business', 'people'],
    subjects: ['math', 'social', 'language'],
    tasks: ['organize', 'analyze'],
    workstyles: ['team', 'mix'],
    labels: ['Обществознание', 'Математика', 'Русский язык'],
  },
  {
    name: 'Маркетолог',
    icon: '◉',
    description: 'Изучает аудиторию и придумывает, как рассказывать людям о продуктах и проектах.',
    interests: ['creative', 'business', 'people'],
    subjects: ['social', 'language', 'math'],
    tasks: ['analyze', 'visual', 'organize'],
    workstyles: ['team', 'mix'],
    labels: ['Обществознание', 'Русский язык', 'Математика'],
  },
  {
    name: 'Учитель',
    icon: '♡',
    description: 'Объясняет сложные темы понятным языком и помогает ученикам развиваться.',
    interests: ['people', 'creative'],
    subjects: ['language', 'biology', 'social'],
    tasks: ['teach', 'organize'],
    workstyles: ['team', 'mix'],
    labels: ['Русский язык', 'Биология', 'Обществознание'],
  },
  {
    name: 'Психолог',
    icon: '☼',
    description: 'Помогает людям лучше понимать себя, справляться с трудностями и находить решения.',
    interests: ['people', 'science'],
    subjects: ['biology', 'social', 'language'],
    tasks: ['teach', 'research'],
    workstyles: ['team', 'mix'],
    labels: ['Биология', 'Обществознание', 'Русский язык'],
  },
  {
    name: 'Биолог-исследователь',
    icon: '❋',
    description: 'Изучает живые организмы и природные процессы, проводит наблюдения и эксперименты.',
    interests: ['science', 'nature'],
    subjects: ['biology', 'chemistry', 'physics'],
    tasks: ['research', 'analyze'],
    workstyles: ['focus', 'mix'],
    labels: ['Биология', 'Химия', 'Физика'],
  },
  {
    name: 'Специалист по экологии',
    icon: '♧',
    description: 'Оценивает состояние окружающей среды и ищет способы бережнее использовать ресурсы.',
    interests: ['nature', 'science'],
    subjects: ['biology', 'chemistry', 'social'],
    tasks: ['research', 'analyze', 'organize'],
    workstyles: ['focus', 'mix'],
    labels: ['Биология', 'Химия', 'Обществознание'],
  },
  {
    name: 'Графический дизайнер',
    icon: '✦',
    description: 'Создаёт визуальные материалы: айдентику, иллюстрации, плакаты и оформление.',
    interests: ['creative'],
    subjects: ['art', 'language'],
    tasks: ['visual'],
    workstyles: ['focus', 'mix'],
    labels: ['Искусство', 'Русский язык'],
  },
  {
    name: 'Лаборант-исследователь',
    icon: '⚗',
    description: 'Подготавливает и проводит лабораторные опыты, аккуратно фиксирует результаты.',
    interests: ['science'],
    subjects: ['chemistry', 'biology', 'physics'],
    tasks: ['research', 'analyze'],
    workstyles: ['focus'],
    labels: ['Химия', 'Биология', 'Физика'],
  },
  {
    name: 'Специалист по HR',
    icon: '♡',
    description: 'Помогает командам находить сотрудников, адаптироваться и развиваться на работе.',
    interests: ['people', 'business'],
    subjects: ['social', 'language'],
    tasks: ['teach', 'organize'],
    workstyles: ['team', 'mix'],
    labels: ['Обществознание', 'Русский язык'],
  },
];

const form = document.querySelector('#quiz-form');
const results = document.querySelector('#results');
const resultGrid = document.querySelector('#result-grid');
const clarificationForm = document.querySelector('#clarification-form');
const resultsTitle = document.querySelector('#results-title');
const resultsDescription = document.querySelector('#results-description');
const progressLabel = document.querySelector('#progress-label');
const progressFill = document.querySelector('#progress-fill');
const steps = [...form.querySelectorAll('.question-block')];
const backButton = document.querySelector('#back-button');
const nextButton = document.querySelector('#next-button');
let activeStep = 0;
let baseAnswers = null;
const subjectNames = {
  math: 'Математика',
  informatics: 'Информатика',
  biology: 'Биология',
  physics: 'Физика',
  language: 'Русский язык',
  social: 'Обществознание',
  art: 'Искусство',
  chemistry: 'Химия',
};
const interestNames = {
  tech: 'технологии',
  people: 'работа с людьми',
  creative: 'творчество',
  business: 'организация',
  science: 'исследования',
  nature: 'природа',
};
const taskNames = {
  build: 'создание и разработка',
  visual: 'дизайн',
  analyze: 'анализ',
  teach: 'объяснение и помощь',
  organize: 'организация',
  research: 'исследования',
};
const workstyleNames = {
  focus: 'самостоятельная работа',
  team: 'работа в команде',
  mix: 'сочетание самостоятельной работы и общения',
};

function getSelected(name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function rankProfessions(answers, clarification = null) {
  const possibleScore =
    answers.interests.length * 2 +
    answers.subjects.length +
    answers.tasks.length * 3 +
    answers.workstyles.length * 2 +
    (clarification ? 7 : 0);

  return professions
    .map((profession) => {
      const interestMatches = profession.interests.filter((value) => answers.interests.includes(value)).length;
      const subjectMatches = profession.subjects.filter((value) => answers.subjects.includes(value)).length;
      const taskMatches = profession.tasks.filter((value) => answers.tasks.includes(value)).length;
      const styleMatches = profession.workstyles.filter((value) => answers.workstyles.includes(value)).length;
      const clarificationTaskMatch = clarification && profession.tasks.includes(clarification.task) ? 4 : 0;
      const clarificationStyleMatch = clarification && profession.workstyles.includes(clarification.workstyle) ? 3 : 0;
      const score =
        interestMatches * 2 +
        subjectMatches +
        taskMatches * 3 +
        styleMatches * 2 +
        clarificationTaskMatch +
        clarificationStyleMatch;
      return {
        ...profession,
        score,
        matches: interestMatches + subjectMatches + taskMatches + styleMatches +
          Number(clarificationTaskMatch > 0) + Number(clarificationStyleMatch > 0),
      };
    })
    .sort((a, b) => b.score - a.score || b.matches - a.matches || a.name.localeCompare(b.name, 'ru'))
    .slice(0, 3)
    .map((profession) => ({
      ...profession,
      percent: possibleScore ? Math.round((profession.score / possibleScore) * 100) : 0,
    }));
}

function renderResults(matches, answers, clarification = null) {
  resultGrid.innerHTML = matches.map((item) => {
    const reasons = [];
    const matchedInterests = item.interests
      .filter((value) => answers.interests.includes(value))
      .map((value) => interestNames[value]);
    const matchedSubjects = item.subjects
      .filter((value) => answers.subjects.includes(value))
      .map((value) => subjectNames[value]);
    const matchedTasks = item.tasks
      .filter((value) => answers.tasks.includes(value))
      .map((value) => taskNames[value]);
    const matchedStyles = item.workstyles
      .filter((value) => answers.workstyles.includes(value))
      .map((value) => workstyleNames[value]);

    if (matchedInterests.length) reasons.push(`Интересы: ${matchedInterests.join(', ')}`);
    if (matchedSubjects.length) reasons.push(`Предметы: ${matchedSubjects.join(', ')}`);
    if (matchedTasks.length) reasons.push(`Задачи: ${matchedTasks.join(', ')}`);
    if (matchedStyles.length) reasons.push(`Формат: ${matchedStyles.join(', ')}`);
    if (clarification && item.tasks.includes(clarification.task)) {
      reasons.push(`Уточнение: подходит задача «${taskNames[clarification.task]}»`);
    }
    if (clarification && item.workstyles.includes(clarification.workstyle)) {
      reasons.push(`Уточнение: подходит формат «${workstyleNames[clarification.workstyle]}»`);
    }

    return `
      <article class="result-card">
        <div class="result-top">
          <span class="result-icon" aria-hidden="true">${item.icon}</span>
          <span class="match-badge">совпадение ${item.percent}%</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="result-explanation">
          <strong>Почему подходит:</strong>
          <ul>${reasons.length
            ? reasons.map((reason) => `<li>${reason}</li>`).join('')
            : '<li>Профессия попала в подбор по общему сочетанию твоих ответов.</li>'}</ul>
        </div>
      </article>`;
  }).join('');
}

function showStep() {
  steps.forEach((step, index) => {
    step.hidden = index !== activeStep;
  });
  progressLabel.textContent = `Шаг ${activeStep + 1} из ${steps.length}`;
  progressFill.style.width = `${((activeStep + 1) / steps.length) * 100}%`;
  backButton.hidden = activeStep === 0;
  nextButton.innerHTML = activeStep === steps.length - 1
    ? 'Показать результат <span>→</span>'
    : 'Дальше <span>→</span>';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (activeStep < steps.length - 1) {
    activeStep += 1;
    showStep();
    steps[activeStep].focus();
    return;
  }

  const answers = {
    interests: [...new Set([...getSelected('interests'), ...getSelected('strengths')])],
    subjects: getSelected('subjects'),
    tasks: getSelected('tasks'),
    workstyles: getSelected('workstyle'),
  };

  if (!answers.interests.length && !answers.subjects.length && !answers.tasks.length && !answers.workstyles.length) {
    document.querySelector('.question-block').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  baseAnswers = answers;
  renderResults(rankProfessions(baseAnswers), baseAnswers);
  form.hidden = true;
  results.hidden = false;
  clarificationForm.hidden = false;
  resultsTitle.textContent = 'Предварительно тебе могут подойти';
  resultsDescription.textContent = 'Ответь ещё на два коротких вопроса — и мы уточним подбор.';
  progressLabel.textContent = 'Уточняем подбор';
  progressFill.style.width = '100%';
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

clarificationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!baseAnswers || !clarificationForm.reportValidity()) return;

  const clarificationData = new FormData(clarificationForm);
  const clarification = {
    task: clarificationData.get('clarify-task'),
    workstyle: clarificationData.get('clarify-style'),
  };

  renderResults(rankProfessions(baseAnswers, clarification), baseAnswers, clarification);
  clarificationForm.hidden = true;
  resultsTitle.textContent = 'Вот какие профессии могут подойти';
  resultsDescription.textContent = 'Уточнили подбор с учётом твоих предпочтений по задачам и формату работы.';
  progressLabel.textContent = 'Готово!';
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

backButton.addEventListener('click', () => {
  if (activeStep > 0) {
    activeStep -= 1;
    showStep();
    steps[activeStep].focus();
  }
});

document.querySelector('#restart-button').addEventListener('click', () => {
  results.hidden = true;
  form.reset();
  form.hidden = false;
  clarificationForm.reset();
  clarificationForm.hidden = true;
  baseAnswers = null;
  activeStep = 0;
  showStep();
  document.querySelector('#quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

steps.forEach((step, index) => {
  step.hidden = index !== 0;
  step.tabIndex = -1;
});
showStep();
