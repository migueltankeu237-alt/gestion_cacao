/* assets/js/script.js
   Script global pour Gestion Cacao
   - Toggle nav mobile
   - Validation de formulaires
   - Show/Hide password
   - Confirmations de suppression
   - Initialisation Chart.js si canvas#cacaoChart présent
*/

document.addEventListener('DOMContentLoaded', function () {
  // ---------- Helpers ----------
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));

  const isEmpty = v => v === null || v === undefined || String(v).trim() === '';

  // ---------- Responsive nav toggle (optionnel) ----------
  (function navToggle() {
    // Si tu as un bouton burger avec id #navToggle et un menu principal #mainNav
    const btn = $('#navToggle');
    const nav = $('#mainNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      nav.classList.toggle('open');
      btn.classList.toggle('open');
    });
  })();

  // ---------- Show / hide password (œil) ----------
  (function passwordEyes() {
    // S'il y a des inputs avec data-eye="true", on ajoute l'œil
    const pwInputs = $$('input[type="password"][data-eye="true"]');
    pwInputs.forEach(input => {
      // create wrapper if not already wrapped
      const wrapper = document.createElement('div');
      wrapper.className = 'pw-wrapper';
      input.parentNode.insertBefore(wrapper, input);
      wrapper.appendChild(input);

      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'pw-eye';
      eye.setAttribute('aria-label', 'Afficher le mot de passe');
      eye.innerHTML = '👁'; // simple icon; tu peux remplacer par SVG

      wrapper.style.position = 'relative';
      eye.style.position = 'absolute';
      eye.style.right = '8px';
      eye.style.top = '50%';
      eye.style.transform = 'translateY(-50%)';
      eye.style.border = 'none';
      eye.style.background = 'transparent';
      eye.style.cursor = 'pointer';
      eye.style.fontSize = '18px';
      wrapper.appendChild(eye);

      eye.addEventListener('click', () => {
        if (input.type === 'password') {
          input.type = 'text';
          eye.innerHTML = '🙈';
          eye.setAttribute('aria-label', 'Masquer le mot de passe');
        } else {
          input.type = 'password';
          eye.innerHTML = '👁';
          eye.setAttribute('aria-label', 'Afficher le mot de passe');
        }
      });
    });
  })();

  // ---------- Form validation helper ----------
  function validateForm(form, rules) {
    // rules: { fieldName: { required: true, min: 3, type: 'email' } }
    const errors = [];
    for (const name in rules) {
      const el = form.elements[name];
      const rule = rules[name];
      const val = el ? el.value.trim() : '';
      if (rule.required && isEmpty(val)) {
        errors.push(rule.label || name + ' requis');
        continue;
      }
      if (rule.min && val.length < rule.min) {
        errors.push((rule.label || name) + ' doit avoir au moins ' + rule.min + ' caractères');
      }
      if (rule.type === 'email') {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val && !re.test(val)) errors.push('Email invalide');
      }
      if (rule.type === 'number') {
        if (val && isNaN(Number(val))) errors.push((rule.label || name) + ' doit être un nombre');
      }
    }
    return errors;
  }

  // ---------- Apply validations to known forms ----------
  (function applyFormValidations() {
    // Connexion (index.php)
    const loginForm = $('#loginForm'); // ajoute id="loginForm" sur ton form
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        const errs = validateForm(loginForm, {
          email: { required: true, type: 'email', label: 'Email' },
          password: { required: true, min: 3, label: 'Mot de passe' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(loginForm, errs);
        }
      });
    }

    // Inscription (register.php)
    const registerForm = $('#registerForm'); // id="registerForm"
    if (registerForm) {
      registerForm.addEventListener('submit', e => {
        const errs = validateForm(registerForm, {
          nom: { required: true, min: 2, label: 'Nom' },
          email: { required: true, type: 'email', label: 'Email' },
          password: { required: true, min: 6, label: 'Mot de passe' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(registerForm, errs);
        }
      });
    }

    // Récoltes (recoltes.php)
    const recolteForm = $('#recolteForm'); // id="recolteForm"
    if (recolteForm) {
      recolteForm.addEventListener('submit', e => {
        const errs = validateForm(recolteForm, {
          date: { required: true, label: 'Date' },
          quantite: { required: true, type: 'number', label: 'Quantité' },
          parcelle: { required: true, min: 1, label: 'Parcelle' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(recolteForm, errs);
        }
      });
    }

    // Ventes (ventes.php)
    const venteForm = $('#venteForm'); // id="venteForm"
    if (venteForm) {
      venteForm.addEventListener('submit', e => {
        const errs = validateForm(venteForm, {
          date: { required: true, label: 'Date' },
          quantite: { required: true, type: 'number', label: 'Quantité' },
          prix: { required: true, type: 'number', label: 'Prix' },
          acheteur: { required: true, min: 2, label: 'Acheteur' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(venteForm, errs);
        }
      });
    }
  })();

  // ---------- showFormErrors: affichage simple ----------
  function showFormErrors(form, errors) {
    // Supprime les anciens messages
    const old = form.querySelector('.form-errors');
    if (old) old.remove();

    const box = document.createElement('div');
    box.className = 'form-errors';
    box.style.background = '#ffe6e6';
    box.style.color = '#900';
    box.style.padding = '10px';
    box.style.margin = '8px 0';
    box.style.border = '1px solid #f5c2c2';
    box.innerHTML = '<strong>Erreur</strong><ul>' + errors.map(e => `<li>${e}</li>`).join('') + '</ul>';
    form.prepend(box);
    // scroll to form
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ---------- Confirmation pour suppression ----------
  (function deleteConfirm() {
    // Les boutons doivent avoir la classe .btn-delete et un data-msg optionnel
    const dels = $$('.btn-delete');
    dels.forEach(btn => {
      btn.addEventListener('click', function (e) {
        const msg = this.getAttribute('data-msg') || 'Voulez-vous vraiment supprimer cet élément ?';
        if (!confirm(msg)) e.preventDefault();
      });
    });
  })();

  // ---------- Chart.js initialisation pour stats ----------
  (function cacaoChartInit() {
    const canvas = $('#cacaoChart');
    if (!canvas) return;

    // Si PHP injecte des variables globales, ex:
    // <script>window.cacaoChartData = { labels: [...], datasets: [{ label: 'Récoltes', data: [...] }] };</script>
    if (window.cacaoChartData && window.cacaoChartData.labels && window.cacaoChartData.datasets) {
      initChart(canvas, window.cacaoChartData);
      return;
    }

    // Sinon : essayer de fetch un endpoint JSON '/stats_data.php'
    // Attends: si tu n'as pas créé ce fichier, la fetch échouera silencieusement
    fetch('/stats_data.php', { method: 'GET' })
      .then(resp => {
        if (!resp.ok) throw new Error('No stats endpoint');
        return resp.json();
      })
      .then(json => {
        // s'attend à { labels: [...], datasets: [...] }
        if (json && json.labels && json.datasets) {
          initChart(canvas, json);
        } else if (json && json.labels && json.data) {
          // compatibilité simple: datasets construit ici
          initChart(canvas, {
            labels: json.labels,
            datasets: [{ label: 'Récoltes (Kg)', data: json.data, fill: true, tension: 0.4 }]
          });
        } else {
          console.warn('Format JSON stats inattendu', json);
        }
      })
      .catch(err => {
        console.warn('Aucune source de données pour Chart.js — insère window.cacaoChartData via PHP ou crée /stats_data.php', err);
      });
  })();

  // ---------- initChart: wrapper Chart.js ----------
  function initChart(canvas, chartData) {
    // Charge Chart.js si besoin (si tu ne l'inclus pas déjà via <script src="...">)
    // Ici on suppose que Chart est déjà disponible (nous l'incluons via CDN dans stats.php)
    if (typeof Chart === 'undefined') {
      console.error('Chart.js non trouvé. Ajoute <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> dans la page.');
      return;
    }

    try {
      // Default dataset styling si l'utilisateur ne l'a pas fourni
      chartData.datasets = chartData.datasets.map((ds, i) => {
        // Si l'utilisateur n'a pas précisé label ou data, on ignore
        const label = ds.label || ('Série ' + (i + 1));
        const data = ds.data || ds.qte || [];
        // On applique des valeurs par défaut non agressives
        return Object.assign({
          label: label,
          data: data,
          fill: !!ds.fill,
          tension: ds.tension !== undefined ? ds.tension : 0.4,
          borderWidth: ds.borderWidth !== undefined ? ds.borderWidth : 2
        }, ds);
      });

      // Créer le graphique (ligne)
      new Chart(canvas.getContext('2d'), {
        type: chartData.type || 'line',
        data: {
          labels: chartData.labels || [],
          datasets: chartData.datasets
        },
        options: chartData.options || {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, position: 'top' },
            tooltip: { mode: 'index', intersect: false }
          },
          scales: {
            x: { display: true, title: { display: false } },
            y: { display: true, title: { display: false }, beginAtZero: true }
          }
        }
      });
    } catch (e) {
      console.error('Erreur lors de l\'initialisation du chart', e);
    }
  }

  // ---------- Small UI polish: auto-hide success messages ----------
  (function autoHideAlerts() {
    const alerts = $$('.auto-hide-alert');
    alerts.forEach(a => {
      setTimeout(() => {
        try { a.style.transition = 'opacity 400ms'; a.style.opacity = '0'; setTimeout(()=>a.remove(), 450); } catch(e) {}
      }, 3500);
    });
  })();

}); // DOMContentLoaded end


/* assets/js/script.js
 * Script global pour Gestion Cacao
 * - Toggle nav mobile
 * - Validation de formulaires
 * - Show/Hide password
 * - Confirmations de suppression
 * - Initialisation Chart.js si canvas#cacaoChart présent
 * - Ajout des fonctionnalités d'en-tête (mode sombre, nav au scroll)
 */

document.addEventListener('DOMContentLoaded', function () {
  // ---------- Helpers ----------
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));

  const isEmpty = v => v === null || v === undefined || String(v).trim() === '';

  // ---------- Navigation et mode sombre (nouveau module) ----------
  (function initHeaderFeatures() {
      const nav = $('#main-nav');
      const themeToggleBtn = $('#theme-toggle');
      const body = $('#body');

      if (!nav || !themeToggleBtn || !body) {
          console.warn("Éléments de l'en-tête non trouvés. Les fonctionnalités de nav et de mode sombre ne seront pas initialisées.");
          return;
      }

      // Changement de couleur de la nav au scroll
      window.addEventListener('scroll', () => {
          if (window.scrollY > 50) {
              nav.classList.add('scrolled');
          } else {
              nav.classList.remove('scrolled');
          }
      });

      // Gestion du mode sombre
      const currentTheme = localStorage.getItem('theme');
      if (currentTheme) {
          body.classList.add(currentTheme);
          if (currentTheme === 'dark-mode') {
              themeToggleBtn.querySelector('i').classList.remove('fa-moon');
              themeToggleBtn.querySelector('i').classList.add('fa-sun');
          }
      }

      themeToggleBtn.addEventListener('click', () => {
          if (body.classList.contains('dark-mode')) {
              body.classList.remove('dark-mode');
              localStorage.setItem('theme', 'light-mode');
              themeToggleBtn.querySelector('i').classList.remove('fa-sun');
              themeToggleBtn.querySelector('i').classList.add('fa-moon');
          } else {
              body.classList.add('dark-mode');
              localStorage.setItem('theme', 'dark-mode');
              themeToggleBtn.querySelector('i').classList.remove('fa-moon');
              themeToggleBtn.querySelector('i').classList.add('fa-sun');
          }
      });
  })();

  // ---------- Responsive nav toggle (optionnel) ----------
  (function navToggle() {
    const btn = $('#navToggle');
    const nav = $('#mainNav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      nav.classList.toggle('open');
      btn.classList.toggle('open');
    });
  })();

  // ---------- Show / hide password (œil) ----------
  (function passwordEyes() {
    const pwInputs = $$('input[type="password"][data-eye="true"]');
    pwInputs.forEach(input => {
      const wrapper = document.createElement('div');
      wrapper.className = 'pw-wrapper';
      input.parentNode.insertBefore(wrapper, input);
      wrapper.appendChild(input);

      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'pw-eye';
      eye.setAttribute('aria-label', 'Afficher le mot de passe');
      eye.innerHTML = '👁'; 

      wrapper.style.position = 'relative';
      eye.style.position = 'absolute';
      eye.style.right = '8px';
      eye.style.top = '50%';
      eye.style.transform = 'translateY(-50%)';
      eye.style.border = 'none';
      eye.style.background = 'transparent';
      eye.style.cursor = 'pointer';
      eye.style.fontSize = '18px';
      wrapper.appendChild(eye);

      eye.addEventListener('click', () => {
        if (input.type === 'password') {
          input.type = 'text';
          eye.innerHTML = '🙈';
          eye.setAttribute('aria-label', 'Masquer le mot de passe');
        } else {
          input.type = 'password';
          eye.innerHTML = '👁';
          eye.setAttribute('aria-label', 'Afficher le mot de passe');
        }
      });
    });
  })();

  // ---------- Form validation helper ----------
  function validateForm(form, rules) {
    const errors = [];
    for (const name in rules) {
      const el = form.elements[name];
      const rule = rules[name];
      const val = el ? el.value.trim() : '';
      if (rule.required && isEmpty(val)) {
        errors.push(rule.label || name + ' requis');
        continue;
      }
      if (rule.min && val.length < rule.min) {
        errors.push((rule.label || name) + ' doit avoir au moins ' + rule.min + ' caractères');
      }
      if (rule.type === 'email') {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val && !re.test(val)) errors.push('Email invalide');
      }
      if (rule.type === 'number') {
        if (val && isNaN(Number(val))) errors.push((rule.label || name) + ' doit être un nombre');
      }
    }
    return errors;
  }

  // ---------- Apply validations to known forms ----------
  (function applyFormValidations() {
    const loginForm = $('#loginForm'); 
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        const errs = validateForm(loginForm, {
          email: { required: true, type: 'email', label: 'Email' },
          password: { required: true, min: 3, label: 'Mot de passe' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(loginForm, errs);
        }
      });
    }

    const registerForm = $('#registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', e => {
        const errs = validateForm(registerForm, {
          nom: { required: true, min: 2, label: 'Nom' },
          email: { required: true, type: 'email', label: 'Email' },
          password: { required: true, min: 6, label: 'Mot de passe' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(registerForm, errs);
        }
      });
    }

    const recolteForm = $('#recolteForm');
    if (recolteForm) {
      recolteForm.addEventListener('submit', e => {
        const errs = validateForm(recolteForm, {
          date: { required: true, label: 'Date' },
          quantite: { required: true, type: 'number', label: 'Quantité' },
          parcelle: { required: true, min: 1, label: 'Parcelle' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(recolteForm, errs);
        }
      });
    }

    const venteForm = $('#venteForm');
    if (venteForm) {
      venteForm.addEventListener('submit', e => {
        const errs = validateForm(venteForm, {
          date: { required: true, label: 'Date' },
          quantite: { required: true, type: 'number', label: 'Quantité' },
          prix_unit: { required: true, type: 'number', label: 'Prix Unitaire' },
          prix_total: { required: true, type: 'number', label: 'Prix Total' },
          acheteur: { required: true, min: 2, label: 'Acheteur' }
        });
        if (errs.length) {
          e.preventDefault();
          showFormErrors(venteForm, errs);
        }
      });
    }
  })();

  // ---------- showFormErrors: affichage simple ----------
  function showFormErrors(form, errors) {
    const old = form.querySelector('.form-errors');
    if (old) old.remove();

    const box = document.createElement('div');
    box.className = 'form-errors';
    box.style.background = '#ffe6e6';
    box.style.color = '#900';
    box.style.padding = '10px';
    box.style.margin = '8px 0';
    box.style.border = '1px solid #f5c2c2';
    box.innerHTML = '<strong>Erreur</strong><ul>' + errors.map(e => `<li>${e}</li>`).join('') + '</ul>';
    form.prepend(box);
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // ---------- Confirmation pour suppression ----------
  (function deleteConfirm() {
    const dels = $$('.btn-delete');
    dels.forEach(btn => {
      btn.addEventListener('click', function (e) {
        const msg = this.getAttribute('data-msg') || 'Voulez-vous vraiment supprimer cet élément ?';
        if (!confirm(msg)) e.preventDefault();
      });
    });
  })();

  // ---------- Chart.js initialisation pour stats ----------
  (function cacaoChartInit() {
    const canvas = $('#cacaoChart');
    if (!canvas) return;

    if (window.cacaoChartData && window.cacaoChartData.labels && window.cacaoChartData.datasets) {
      initChart(canvas, window.cacaoChartData);
      return;
    }

    fetch('/stats_data.php', { method: 'GET' })
      .then(resp => {
        if (!resp.ok) throw new Error('No stats endpoint');
        return resp.json();
      })
      .then(json => {
        if (json && json.labels && json.datasets) {
          initChart(canvas, json);
        } else if (json && json.labels && json.data) {
          initChart(canvas, {
            labels: json.labels,
            datasets: [{ label: 'Récoltes (Kg)', data: json.data, fill: true, tension: 0.4 }]
          });
        } else {
          console.warn('Format JSON stats inattendu', json);
        }
      })
      .catch(err => {
        console.warn('Aucune source de données pour Chart.js — insère window.cacaoChartData via PHP ou crée /stats_data.php', err);
      });
  })();

  // ---------- initChart: wrapper Chart.js ----------
  function initChart(canvas, chartData) {
    if (typeof Chart === 'undefined') {
      console.error('Chart.js non trouvé. Ajoute <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> dans la page.');
      return;
    }

    try {
      chartData.datasets = chartData.datasets.map((ds, i) => {
        const label = ds.label || ('Série ' + (i + 1));
        const data = ds.data || ds.qte || [];
        return Object.assign({
          label: label,
          data: data,
          fill: !!ds.fill,
          tension: ds.tension !== undefined ? ds.tension : 0.4,
          borderWidth: ds.borderWidth !== undefined ? ds.borderWidth : 2
        }, ds);
      });

      new Chart(canvas.getContext('2d'), {
        type: chartData.type || 'line',
        data: {
          labels: chartData.labels || [],
          datasets: chartData.datasets
        },
        options: chartData.options || {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, position: 'top' },
            tooltip: { mode: 'index', intersect: false }
          },
          scales: {
            x: { display: true, title: { display: false } },
            y: { display: true, title: { display: false }, beginAtZero: true }
          }
        }
      });
    } catch (e) {
      console.error('Erreur lors de l\'initialisation du chart', e);
    }
  }

  // ---------- Small UI polish: auto-hide success messages ----------
  (function autoHideAlerts() {
    const alerts = $$('.auto-hide-alert');
    alerts.forEach(a => {
      setTimeout(() => {
        try { a.style.transition = 'opacity 400ms'; a.style.opacity = '0'; setTimeout(()=>a.remove(), 450); } catch(e) {}
      }, 3500);
    });
  })();

}); // DOMContentLoaded end