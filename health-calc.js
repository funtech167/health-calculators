/*
 * Free Health Calculators
 * By DailyHealthLeaf.com - https://dailyhealthleaf.com/health-tools/
 * MIT License. Plain JavaScript, no libraries, works offline.
 *
 * These are general estimates for healthy adults. Not medical advice.
 */
(function () {
  'use strict';

  var LB_TO_KG = 0.45359237;
  var IN_TO_CM = 2.54;

  function $(id) { return document.getElementById(id); }
  function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? null : v; }
  function round(n, d) { var p = Math.pow(10, d || 0); return Math.round(n * p) / p; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }

  function show(id, html) { var el = $(id); el.innerHTML = html; el.hidden = false; }
  function error(id, msg) { show(id, '<p class="err">' + msg + '</p>'); }

  /* ---------- Tabs ---------- */
  function openTab(name) {
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === name;
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
      $('panel-' + tabs[i].getAttribute('data-tab')).hidden = !on;
    }
    if (history.replaceState) history.replaceState(null, '', '#' + name);
  }

  /* ---------- Shared: unit switch ---------- */
  function units(prefix) {
    var r = document.querySelector('input[name="' + prefix + '-unit"]:checked');
    return r ? r.value : 'metric';
  }
  function syncUnits(prefix) {
    var metric = units(prefix) === 'metric';
    var m = document.querySelectorAll('.' + prefix + '-metric');
    var i2 = document.querySelectorAll('.' + prefix + '-imperial');
    for (var a = 0; a < m.length; a++) m[a].hidden = !metric;
    for (var b = 0; b < i2.length; b++) i2[b].hidden = metric;
  }
  function weightKg(prefix) {
    if (units(prefix) === 'metric') return num(prefix + '-kg');
    var lb = num(prefix + '-lb');
    return lb === null ? null : lb * LB_TO_KG;
  }
  function heightCm(prefix) {
    if (units(prefix) === 'metric') return num(prefix + '-cm');
    var ft = num(prefix + '-ft'), inch = num(prefix + '-in') || 0;
    if (ft === null && !inch) return null;
    return ((ft || 0) * 12 + inch) * IN_TO_CM;
  }

  /* ---------- 1. Water intake ---------- */
  // Base: about 33 ml per kg of body weight, then extra for exercise,
  // hot weather, pregnancy and breastfeeding.
  function water() {
    var kg = weightKg('w');
    if (!kg || kg < 25 || kg > 300) return error('w-out', 'Please enter a weight between 25 and 300 kg (55 to 660 lb).');
    var exercise = Math.min(Math.max(num('w-exercise') || 0, 0), 600);
    var climate = parseFloat($('w-climate').value);
    var extra = parseFloat($('w-life').value);

    var ml = kg * 33;
    ml += (exercise / 30) * 350;       // about 350 ml per 30 minutes of exercise
    ml *= climate;                     // hot weather raises needs
    ml += extra;                       // pregnancy +300 ml, breastfeeding +700 ml
    ml = Math.min(ml, 6000);

    var litres = ml / 1000;
    var glasses = ml / 250;
    var oz = ml / 29.5735;
    show('w-out',
      '<p class="big">' + round(litres, 1) + ' litres a day</p>' +
      '<p>That is about <b>' + Math.round(glasses) + ' glasses</b> (250 ml each) or <b>' + Math.round(oz) + ' fl oz</b>.</p>' +
      '<p>This counts all drinks. Food like fruit, soup and vegetables also gives you some water.</p>' +
      '<p class="tip">Simple check: pale yellow pee usually means you are drinking enough. ' +
      'If you have kidney, heart or liver problems, ask your doctor how much to drink.</p>' +
      more('water-intake-calculator', 'Get a drinking schedule and hydration tips'));
  }

  /* ---------- 2. BMI ---------- */
  function bmi() {
    var kg = weightKg('b'), cm = heightCm('b');
    if (!kg || !cm || cm < 100 || cm > 250 || kg < 25 || kg > 300) {
      return error('b-out', 'Please enter a real height and weight.');
    }
    var m = cm / 100;
    var val = kg / (m * m);
    var label, cls;
    if (val < 18.5) { label = 'Underweight'; cls = 'blue'; }
    else if (val < 25) { label = 'Healthy weight'; cls = 'green'; }
    else if (val < 30) { label = 'Overweight'; cls = 'amber'; }
    else { label = 'Obese'; cls = 'red'; }

    var lo = 18.5 * m * m, hi = 24.9 * m * m;
    var range = units('b') === 'metric'
      ? round(lo, 1) + ' to ' + round(hi, 1) + ' kg'
      : Math.round(lo / LB_TO_KG) + ' to ' + Math.round(hi / LB_TO_KG) + ' lb';

    show('b-out',
      '<p class="big">BMI ' + round(val, 1) + ' <span class="pill ' + cls + '">' + label + '</span></p>' +
      '<p>A healthy weight for your height is about <b>' + range + '</b>.</p>' +
      '<p class="tip">BMI is a quick check, not a diagnosis. It does not see muscle, bone or where fat sits. ' +
      'It is not made for children, teens or pregnant women. Some groups, such as many South Asian and East Asian adults, ' +
      'may have higher health risk at a lower BMI.</p>' +
      more('bmi-calculator', 'See what your BMI means and health tips'));
  }

  /* ---------- 3. Calories (Mifflin-St Jeor) ---------- */
  function calories() {
    var kg = weightKg('c'), cm = heightCm('c'), age = num('c-age');
    var sex = $('c-sex').value;
    var act = parseFloat($('c-activity').value);
    if (!kg || !cm || !age || age < 18 || age > 100 || cm < 100 || cm > 250 || kg < 30 || kg > 300) {
      return error('c-out', 'Please fill in age (18 to 100), height (100 to 250 cm) and weight (30 to 300 kg).');
    }
    var bmr = 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
    var tdee = bmr * act;
    var floor = sex === 'male' ? 1500 : 1200;
    var lose = Math.max(tdee - 500, floor);
    var loseText = lose < tdee ? fmt(lose) : 'Not advised without a doctor';
    var gain = tdee + 300;

    show('c-out',
      '<p class="big">' + fmt(tdee) + ' calories a day</p>' +
      '<p>This is about what you burn in a normal day, so eating this much keeps your weight steady.</p>' +
      '<table><tr><th>Goal</th><th>Calories a day</th></tr>' +
      '<tr><td>Lose weight slowly (about 0.5 kg / 1 lb a week)</td><td>' + loseText + '</td></tr>' +
      '<tr><td>Keep the same weight</td><td>' + fmt(tdee) + '</td></tr>' +
      '<tr><td>Gain weight slowly</td><td>' + fmt(gain) + '</td></tr>' +
      '<tr><td>Body at full rest (BMR)</td><td>' + fmt(bmr) + '</td></tr></table>' +
      '<p class="tip">Uses the Mifflin-St Jeor formula. Real needs can be 10% higher or lower. ' +
      'Do not eat below the "lose weight" number without help from a doctor or dietitian.</p>' +
      more('calorie-calculator', 'Get a macro split and meal ideas'));
  }

  /* ---------- 4. Sleep cycles ---------- */
  function parseTime(v) {
    var p = (v || '').split(':');
    if (p.length < 2) return null;
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }
  function clock(mins) {
    mins = ((mins % 1440) + 1440) % 1440;
    var h = Math.floor(mins / 60), m = mins % 60;
    var ap = h < 12 ? 'AM' : 'PM';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }
  function sleep() {
    var mode = $('s-mode').value;
    var t = parseTime($('s-time').value);
    var onset = num('s-onset');
    if (onset === null || onset < 0 || onset > 120) onset = 15;
    if (t === null) return error('s-out', 'Please pick a time.');

    var rows = '', cycles = [6, 5, 4];
    for (var i = 0; i < cycles.length; i++) {
      var c = cycles[i], len = c * 90;
      var time = mode === 'wake' ? t - len - onset : t + onset + len;
      rows += '<li><b>' + clock(time) + '</b> &middot; ' + c + ' cycles, ' + (len / 60) + ' hours of sleep' +
        (c >= 5 ? ' <span class="pill green">best</span>' : '') + '</li>';
    }
    var head = mode === 'wake'
      ? 'To wake up at ' + clock(t) + ', try to go to bed at:'
      : 'If you go to bed at ' + clock(t) + ', try to wake up at:';
    show('s-out',
      '<p><b>' + head + '</b></p><ol class="times">' + rows + '</ol>' +
      '<p class="tip">One sleep cycle is about 90 minutes, but it changes from person to person and night to night. ' +
      'Most adults need 7 to 9 hours. If you often feel tired after a full night, talk to a doctor.</p>' +
      more('sleep-calculator', 'Read more sleep tips'));
  }

  /* ---------- 5. Intermittent fasting ---------- */
  function fasting() {
    var plan = $('f-plan').value.split(':');
    var fast = parseInt(plan[0], 10), eat = parseInt(plan[1], 10);
    var start = parseTime($('f-start').value);
    if (start === null) return error('f-out', 'Please pick the time of your first meal.');
    var end = start + eat * 60;
    show('f-out',
      '<p class="big">Eat from ' + clock(start) + ' to ' + clock(end) + '</p>' +
      '<p>Fast from <b>' + clock(end) + '</b> until <b>' + clock(start) + '</b> the next day (' + fast + ' hours).</p>' +
      '<p>While fasting you can drink water, plain tea or black coffee.</p>' +
      '<p class="tip">Fasting is not safe for everyone. Do not fast if you are pregnant or breastfeeding, under 18, ' +
      'have had an eating disorder, or take medicine for diabetes or blood pressure, unless your doctor says it is OK.</p>' +
      more('intermittent-fasting-calculator', 'See a full fasting timeline'));
  }

  /* ---------- Link back to the full tool ---------- */
  function more(slug, text) {
    return '<p class="more"><a href="https://dailyhealthleaf.com/health-tools/' + slug +
      '/?utm_source=github&amp;utm_medium=tool" target="_blank" rel="noopener">' + text +
      ' on DailyHealthLeaf.com &rarr;</a></p>';
  }

  /* ---------- Wire up ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () { openTab(this.getAttribute('data-tab')); });
    }
    var start = (location.hash || '').replace('#', '');
    openTab($('panel-' + start) ? start : 'water');

    ['w', 'b', 'c'].forEach(function (p) {
      var radios = document.querySelectorAll('input[name="' + p + '-unit"]');
      for (var j = 0; j < radios.length; j++) radios[j].addEventListener('change', function () { syncUnits(p); });
      syncUnits(p);
    });

    var forms = { 'w-form': water, 'b-form': bmi, 'c-form': calories, 's-form': sleep, 'f-form': fasting };
    Object.keys(forms).forEach(function (id) {
      $(id).addEventListener('submit', function (e) { e.preventDefault(); forms[id](); });
    });

    $('s-mode').addEventListener('change', function () {
      $('s-time-label').textContent = this.value === 'wake' ? 'I want to wake up at' : 'I will go to bed at';
    });
  });
})();
