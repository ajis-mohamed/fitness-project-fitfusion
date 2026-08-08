(function(){
  /* ---------------- SIDEBAR (mobile) ---------------- */
  const sidebar = document.getElementById('sidebar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const scrim = document.getElementById('sidebarScrim');
  function openSidebar(){ sidebar.classList.add('open'); scrim.classList.add('open'); }
  function closeSidebar(){ sidebar.classList.remove('open'); scrim.classList.remove('open'); }
  hamburgerBtn.addEventListener('click', openSidebar);
  scrim.addEventListener('click', closeSidebar);

  /* ---------------- SIDEBAR + TABLET-TABBAR PAGE ROUTING ---------------- */
  const navLinks = document.querySelectorAll('.nav-link[data-page], .tab-pill[data-page]');
  const pageViews = document.querySelectorAll('.page-view[data-page-view]');
  const VALID_PAGES = Array.from(pageViews).map(p => p.getAttribute('data-page-view'));

  function goToPage(pageId, opts){
    opts = opts || {};
    if(!VALID_PAGES.includes(pageId)) pageId = 'training';

    pageViews.forEach(p => p.classList.toggle('active', p.getAttribute('data-page-view') === pageId));
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('data-page') === pageId));

    if(!opts.skipHash){
      history.pushState(null, '', '#' + pageId);
    }
    if(!opts.skipScroll){
      window.scrollTo({top:0, behavior:'smooth'});
    }
    closeSidebar();
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      goToPage(link.getAttribute('data-page'));
    });
  });

  window.addEventListener('popstate', () => {
    const hashPage = location.hash.replace('#','') || 'training';
    goToPage(hashPage, {skipHash:true});
  });

  /* land on the right page based on the URL hash on first load */
  (function initRoute(){
    const hashPage = location.hash.replace('#','');
    if(hashPage && VALID_PAGES.includes(hashPage)){
      goToPage(hashPage, {skipHash:true, skipScroll:true});
    }
  })();

  /* ---------------- MODALS ---------------- */
  function openModal(id){ document.getElementById(id).classList.add('open'); document.body.style.overflow='hidden'; }
  function closeModal(id){ document.getElementById(id).classList.remove('open'); document.body.style.overflow=''; }

  document.getElementById('openFiltersBtn').addEventListener('click', () => openModal('filtersModal'));
  document.getElementById('openPricingBtn').addEventListener('click', () => openModal('pricingModal'));

  const tabletUpgradeBtn = document.getElementById('tabletUpgradeBtn');
  if(tabletUpgradeBtn){
    tabletUpgradeBtn.addEventListener('click', () => openModal('pricingModal'));
  }

  document.querySelectorAll('[data-close]').forEach(btn=>{
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay=>{
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closeModal(overlay.id); });
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      document.querySelectorAll('.modal-overlay.open').forEach(o=>closeModal(o.id));
    }
  });

  /* Demo-disabled action buttons: tooltip appears on CLICK (not hover), then auto-hides. */
  function wireDisabledAction(id){
    const el = document.getElementById(id);
    if(!el) return;
    const wrap = el.closest('.tooltip-wrap');
    let hideTimer = null;

    el.addEventListener('click', (e)=>{
      e.preventDefault();

      el.animate(
        [{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],
        {duration:260, easing:'ease-in-out'}
      );

      if(wrap){
        document.querySelectorAll('.tooltip-wrap.show-tooltip').forEach(w=>{
          if(w !== wrap) w.classList.remove('show-tooltip');
        });

        wrap.classList.add('show-tooltip');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(()=> wrap.classList.remove('show-tooltip'), 2600);
      }
    });
  }
  ['continueFreeBtn','upgradeNowBtn'].forEach(wireDisabledAction);

  /* clicking anywhere else dismisses an open demo-tooltip immediately */
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.tooltip-wrap')){
      document.querySelectorAll('.tooltip-wrap.show-tooltip').forEach(w=>w.classList.remove('show-tooltip'));
    }
  });

  /* ---------------- EXERCISE SEARCH ---------------- */
  const EXERCISES = [
    {name:'Plank Hold', tag:'Core'},
    {name:'Bicycle Crunches', tag:'Core'},
    {name:'Russian Twists', tag:'Core'},
    {name:'Hanging Leg Raise', tag:'Core'},
    {name:'Barbell Bicep Curl', tag:'Biceps'},
    {name:'Hammer Curl', tag:'Biceps'},
    {name:'Concentration Curl', tag:'Biceps'},
    {name:'Leg Press', tag:'Leg'},
    {name:'Bulgarian Split Squat', tag:'Leg'},
    {name:'Walking Lunges', tag:'Leg'},
    {name:'Romanian Deadlift', tag:'Leg'},
    {name:'Lat Pulldown', tag:'Lat'},
    {name:'Pull-Ups', tag:'Lat'},
    {name:'Single-Arm Row', tag:'Lat'},
    {name:'Kettlebell Swing', tag:'Full Body'},
    {name:'Push-Ups', tag:'Chest'},
    {name:'Shoulder Press', tag:'Shoulders'},
    {name:'Tricep Dips', tag:'Triceps'},
    {name:'Mountain Climbers', tag:'Core'},
    {name:'Goblet Squat', tag:'Leg'}
  ];

  const searchInput = document.getElementById('exerciseSearch');
  const suggestionsBox = document.getElementById('searchSuggestions');

  function renderSuggestions(query){
    const q = query.trim().toLowerCase();
    if(!q){ suggestionsBox.classList.remove('open'); suggestionsBox.innerHTML=''; return; }

    const matches = EXERCISES.filter(ex =>
      ex.name.toLowerCase().includes(q) || ex.tag.toLowerCase().includes(q)
    );

    if(matches.length === 0){
      suggestionsBox.innerHTML = '<div class="suggestion-empty">No exercises found for "'+escapeHtml(query)+'"</div>';
      suggestionsBox.classList.add('open');
      return;
    }

    suggestionsBox.innerHTML = matches.map(ex =>
      '<div class="suggestion-item" data-name="'+escapeHtml(ex.name)+'">'+
        '<span>'+escapeHtml(ex.name)+'</span>'+
        '<span class="tag">'+escapeHtml(ex.tag)+'</span>'+
      '</div>'
    ).join('');
    suggestionsBox.classList.add('open');
  }

  function escapeHtml(str){
    return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  searchInput.addEventListener('input', (e)=> renderSuggestions(e.target.value));
  searchInput.addEventListener('focus', (e)=>{ if(e.target.value.trim()) renderSuggestions(e.target.value); });

  suggestionsBox.addEventListener('click', (e)=>{
    const item = e.target.closest('.suggestion-item');
    if(!item) return;
    searchInput.value = item.getAttribute('data-name');
    suggestionsBox.classList.remove('open');
  });

  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.search-wrap')){
      suggestionsBox.classList.remove('open');
    }
  });

  /* ---------------- EXERCISE LIBRARY DATA & RENDERING ---------------- */
  const EXERCISE_LIBRARY = [
    { name:'Plank Hold',            image:'https://images.pexels.com/photos/3076509/pexels-photo-3076509.jpeg?auto=compress&cs=tinysrgb&w=500',            level:'Beginner',     type:'Strength', goal:'General Fitness',   duration:'Under 15 min', muscle:['Core'],       equipment:'No Equipment',     location:'Home',     calories:'Under 200 kcal' },
    { name:'Mountain Climbers',     image:'https://images.pexels.com/photos/4761352/pexels-photo-4761352.jpeg?auto=compress&cs=tinysrgb&w=500',     level:'Intermediate', type:'Cardio',   goal:'Lose Fat',          duration:'Under 15 min', muscle:['Core'],       equipment:'No Equipment',     location:'Home',     calories:'200–400 kcal' },
    { name:'Barbell Bicep Curl',    image:'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=500',    level:'Intermediate', type:'Strength', goal:'Build Muscle',      duration:'15–30 min',    muscle:['Biceps'],     equipment:'Barbell',          location:'Gym',      calories:'200–400 kcal' },
    { name:'Hammer Curl',           image:'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=500',           level:'Beginner',     type:'Strength', goal:'Build Muscle',      duration:'Under 15 min', muscle:['Biceps'],     equipment:'Dumbbells',        location:'Gym',      calories:'Under 200 kcal' },
    { name:'Tricep Dips',           image:'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=500',           level:'Intermediate', type:'Strength', goal:'Build Muscle',      duration:'15–30 min',    muscle:['Triceps'],    equipment:'No Equipment',     location:'Home',     calories:'200–400 kcal' },
    { name:'Bulgarian Split Squat', image:'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=500', level:'Advanced',     type:'Strength', goal:'Build Muscle',      duration:'15–30 min',    muscle:['Legs'],       equipment:'Dumbbells',        location:'Gym',      calories:'400–600 kcal' },
    { name:'Walking Lunges',        image:'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=500',        level:'Beginner',     type:'Cardio',   goal:'Improve Endurance', duration:'15–30 min',    muscle:['Legs'],       equipment:'No Equipment',     location:'Outdoors', calories:'200–400 kcal' },
    { name:'Lat Pulldown',          image:'https://images.pexels.com/photos/3837781/pexels-photo-3837781.jpeg?auto=compress&cs=tinysrgb&w=500',          level:'Intermediate', type:'Strength', goal:'Build Muscle',      duration:'15–30 min',    muscle:['Lat / Back'], equipment:'Resistance Bands', location:'Gym',      calories:'200–400 kcal' },
    { name:'Pull-Ups',              image:'https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=500',              level:'Advanced',     type:'Strength', goal:'Build Muscle',      duration:'Under 15 min', muscle:['Lat / Back'], equipment:'No Equipment',     location:'Gym',      calories:'200–400 kcal' },
    { name:'Shoulder Press',        image:'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=500',        level:'Intermediate', type:'Strength', goal:'Build Muscle',      duration:'15–30 min',    muscle:['Shoulders'],  equipment:'Dumbbells',        location:'Gym',      calories:'200–400 kcal' },
    { name:'Kettlebell Swing',      image:'https://images.pexels.com/photos/4753928/pexels-photo-4753928.jpeg?auto=compress&cs=tinysrgb&w=500',      level:'Intermediate', type:'HIIT',     goal:'Improve Endurance', duration:'15–30 min',    muscle:['Legs'],       equipment:'Kettlebell',       location:'Gym',      calories:'400–600 kcal' },
    { name:'Push-Ups',              image:'https://images.pexels.com/photos/176782/pexels-photo-176782.jpeg?auto=compress&cs=tinysrgb&w=500',              level:'Beginner',     type:'Strength', goal:'General Fitness',   duration:'Under 15 min', muscle:['Chest'],      equipment:'No Equipment',     location:'Home',     calories:'Under 200 kcal' }
  ];

  const exerciseGrid = document.getElementById('exerciseGrid');
  const exerciseEmpty = document.getElementById('exerciseEmpty');
  const libraryCount = document.getElementById('libraryCount');

  function renderExercises(list){
    if(!exerciseGrid) return;

    if(list.length === 0){
      exerciseGrid.innerHTML = '';
      exerciseGrid.hidden = true;
      exerciseEmpty.hidden = false;
    } else {
      exerciseGrid.hidden = false;
      exerciseEmpty.hidden = true;
      exerciseGrid.innerHTML = list.map(ex =>
        '<div class="exercise-card">' +
          '<div class="exercise-thumb"><img src="' + ex.image + '" alt="' + escapeHtml(ex.name) + '" loading="lazy"></div>' +
          '<div class="exercise-info">' +
            '<h4>' + escapeHtml(ex.name) + '</h4>' +
            '<div class="exercise-tags">' +
              '<span class="level">' + escapeHtml(ex.level) + '</span>' +
              '<span>' + escapeHtml(ex.muscle.join(' / ')) + '</span>' +
              '<span>' + escapeHtml(ex.duration) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      ).join('');
    }

    if(libraryCount){
      libraryCount.textContent = list.length === EXERCISE_LIBRARY.length
        ? 'Showing all ' + list.length + ' exercises'
        : 'Showing ' + list.length + ' of ' + EXERCISE_LIBRARY.length + ' exercises';
    }
  }

  const filterLevel = document.getElementById('filterLevel');
  const filterType = document.getElementById('filterType');
  const filterGoal = document.getElementById('filterGoal');
  const filterDuration = document.getElementById('filterDuration');
  const filterMuscle = document.getElementById('filterMuscle');
  const filterEquipment = document.getElementById('filterEquipment');
  const filterLocation = document.getElementById('filterLocation');
  const filterCalories = document.getElementById('filterCalories');

  const ANY_VALUES = ['Any level','Any type','Any goal','Any duration','Any muscle group','Any equipment','Anywhere','Any amount'];

  function applyExerciseFilters(){
    const level = filterLevel ? filterLevel.value : '';
    const type = filterType ? filterType.value : '';
    const goal = filterGoal ? filterGoal.value : '';
    const duration = filterDuration ? filterDuration.value : '';
    const muscle = filterMuscle ? filterMuscle.value : '';
    const equipment = filterEquipment ? filterEquipment.value : '';
    const location = filterLocation ? filterLocation.value : '';
    const calories = filterCalories ? filterCalories.value : '';

    const filtered = EXERCISE_LIBRARY.filter(ex => {
      if(!ANY_VALUES.includes(level) && ex.level !== level) return false;
      if(!ANY_VALUES.includes(type) && ex.type !== type) return false;
      if(!ANY_VALUES.includes(goal) && ex.goal !== goal) return false;
      if(!ANY_VALUES.includes(duration) && ex.duration !== duration) return false;
      if(!ANY_VALUES.includes(muscle) && !ex.muscle.includes(muscle)) return false;
      if(!ANY_VALUES.includes(equipment) && ex.equipment !== equipment) return false;
      if(!ANY_VALUES.includes(location) && ex.location !== location) return false;
      if(!ANY_VALUES.includes(calories) && ex.calories !== calories) return false;
      return true;
    });

    renderExercises(filtered);
  }

  function resetExerciseFilters(){
    [filterLevel, filterType, filterGoal, filterDuration, filterMuscle, filterEquipment, filterLocation, filterCalories]
      .forEach(sel => { if(sel) sel.selectedIndex = 0; });
    renderExercises(EXERCISE_LIBRARY);
  }

  const applyFiltersBtn = document.getElementById('applyFiltersBtn');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const emptyResetBtn = document.getElementById('emptyResetBtn');
  const openFiltersBtn2 = document.getElementById('openFiltersBtn2');

  if(applyFiltersBtn){
    applyFiltersBtn.addEventListener('click', ()=>{
      applyExerciseFilters();
      closeModal('filtersModal');
      const lib = document.getElementById('exerciseLibrary');
      if(lib) lib.scrollIntoView({behavior:'smooth', block:'start'});
    });
  }

  if(resetFiltersBtn){
    resetFiltersBtn.addEventListener('click', ()=>{
      resetExerciseFilters();
    });
  }

  if(emptyResetBtn){
    emptyResetBtn.addEventListener('click', ()=>{
      resetExerciseFilters();
      closeModal('filtersModal');
    });
  }

  if(openFiltersBtn2){
    openFiltersBtn2.addEventListener('click', () => openModal('filtersModal'));
  }

  renderExercises(EXERCISE_LIBRARY);

  /* ---------------- WORKOUT TIMER ---------------- */
  const TOTAL_SECONDS = 45 * 60;
  const RADIUS = 84;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  const ringProgress = document.getElementById('ringProgress');
  const ringValue = document.getElementById('ringValue');
  const ringSub = document.getElementById('ringSub');
  const ringValueSec = document.getElementById('ringValueSec');
  const ringSubSec = document.getElementById('ringSubSec');
  const timerStatus = document.getElementById('timerStatus');
  const timerDot = document.getElementById('timerDot');
  const startBtn = document.getElementById('startBtn');
  const startBtnLabel = document.getElementById('startBtnLabel');
  const pauseBtn = document.getElementById('pauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const statDuration = document.getElementById('statDuration');

  if(ringProgress){
    ringProgress.setAttribute('stroke-dasharray', CIRCUMFERENCE.toFixed(1));
    ringProgress.setAttribute('stroke-dashoffset', '0');
  }

  let remaining = TOTAL_SECONDS;
  let running = false;
  let intervalId = null;

  function formatRing(secondsLeft){
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    if(ringValue) ringValue.textContent = String(mins).padStart(2, '0');
    if(ringSub) ringSub.textContent = 'MIN';
    if(ringValueSec) ringValueSec.textContent = String(secs).padStart(2, '0');
    if(ringSubSec) ringSubSec.textContent = 'SEC';
  }

  function updateRing(){
    const fraction = remaining / TOTAL_SECONDS;
    const offset = CIRCUMFERENCE * (1 - fraction);
    if(ringProgress) ringProgress.setAttribute('stroke-dashoffset', offset.toFixed(1));
    formatRing(remaining);
    const minsLeft = Math.ceil(remaining / 60);
    if(statDuration) statDuration.textContent = minsLeft + 'm';
  }

  function tick(){
    if(remaining <= 0){
      stopTimer();
      if(timerStatus) timerStatus.textContent = 'Workout complete 🎉';
      if(timerDot) timerDot.classList.remove('live');
      return;
    }
    remaining -= 1;
    updateRing();
    if(timerStatus) timerStatus.textContent = 'Session in progress…';
  }

  function startTimer(){
    if(running) return;
    running = true;
    if(timerDot) timerDot.classList.add('live');
    if(startBtnLabel) startBtnLabel.innerHTML = 'Resume<br>Workout';
    if(timerStatus) timerStatus.textContent = 'Session in progress…';
    intervalId = setInterval(tick, 1000);
  }

  function pauseTimer(){
    if(!running) return;
    running = false;
    clearInterval(intervalId);
    if(timerDot) timerDot.classList.remove('live');
    if(timerStatus) timerStatus.textContent = 'Paused';
  }

  function stopTimer(){
    running = false;
    clearInterval(intervalId);
  }

  function resetTimer(){
    stopTimer();
    remaining = TOTAL_SECONDS;
    updateRing();
    if(startBtnLabel) startBtnLabel.innerHTML = 'Start<br>Workout';
    if(timerDot) timerDot.classList.remove('live');
    if(timerStatus) timerStatus.textContent = 'Ready when you are';
  }

  if(startBtn){
    startBtn.addEventListener('click', ()=>{
      if(remaining <= 0){ resetTimer(); return; }
      if(running){
        pauseTimer();
        if(startBtnLabel) startBtnLabel.innerHTML = 'Resume<br>Workout';
      } else {
        startTimer();
      }
    });
  }

  if(pauseBtn){
    pauseBtn.addEventListener('click', ()=>{
      if(running){
        pauseTimer();
      } else if(remaining < TOTAL_SECONDS && remaining > 0){
        startTimer();
      } else {
        resetTimer();
      }
    });
  }

  if(resetBtn){
    resetBtn.addEventListener('click', ()=>{
      resetTimer();
    });
  }

  updateRing();
})();