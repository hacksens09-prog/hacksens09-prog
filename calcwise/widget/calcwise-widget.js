/*!
 * Calcwise Widget v1.0.0
 * Calculateurs interactifs embeddables, sans dépendance.
 * Usage : <div data-calcwise="roi-temps"></div> + <script src="calcwise-widget.js"></script>
 * ou     Calcwise.mount(element, config)
 */
(function (global) {
  'use strict';

  var STYLE = [
    '.cw-root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#0f172a;max-width:720px;margin:0 auto;}',
    '.cw-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:28px;box-shadow:0 10px 30px rgba(15,23,42,.06);}',
    '.cw-title{font-size:22px;font-weight:700;margin:0 0 4px;}',
    '.cw-sub{color:#64748b;font-size:14px;margin:0 0 20px;}',
    '.cw-field{margin-bottom:16px;}',
    '.cw-label{display:block;font-size:14px;font-weight:600;margin-bottom:6px;}',
    '.cw-input,.cw-select{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:15px;background:#fff;}',
    '.cw-input:focus,.cw-select:focus{outline:2px solid #4f46e5;outline-offset:1px;border-color:#4f46e5;}',
    '.cw-hint{font-size:12px;color:#94a3b8;margin-top:4px;}',
    '.cw-results{margin-top:22px;background:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;padding:18px;}',
    '.cw-result{display:flex;justify-content:space-between;align-items:baseline;padding:6px 0;font-size:14px;color:#3730a3;}',
    '.cw-result strong{font-size:20px;color:#1e1b4b;}',
    '.cw-result.cw-main strong{font-size:26px;}',
    '.cw-actions{margin-top:18px;display:flex;gap:10px;flex-wrap:wrap;}',
    '.cw-btn{display:inline-block;background:#4f46e5;color:#fff;border:none;border-radius:8px;padding:12px 20px;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none;}',
    '.cw-btn:hover{background:#4338ca;}',
    '.cw-btn.cw-secondary{background:#fff;color:#4f46e5;border:1px solid #c7d2fe;}',
    '.cw-btn.cw-secondary:hover{background:#eef2ff;}',
    '.cw-lead{margin-top:16px;border-top:1px solid #e2e8f0;padding-top:16px;}',
    '.cw-lead input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:15px;margin-bottom:10px;}',
    '.cw-note{font-size:12px;color:#64748b;margin-top:10px;}',
    '.cw-success{background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;border-radius:8px;padding:12px;font-size:14px;margin-top:12px;}'
  ].join('\n');

  function injectStyle() {
    if (typeof document === 'undefined' || document.getElementById('cw-styles')) return;
    var style = document.createElement('style');
    style.id = 'cw-styles';
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function formatEUR(n) {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  }

  function formatNumber(n) {
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n);
  }

  var presets = {
    'roi-temps': function (overrides) {
      var base = {
        key: 'roi-temps',
        title: 'Combien votre équipe gagnerait en automatisant ?',
        subtitle: 'Estimez en 30 secondes le gain annuel d\'un calculateur Calcwise.',
        ctaLabel: 'Recevoir mon estimation détaillée',
        fields: [
          { id: 'heures', label: 'Heures perdues en tâches admin par semaine et par personne', type: 'number', default: 10, min: 0, max: 60, step: 1, suffix: 'h' },
          { id: 'personnes', label: 'Nombre de personnes concernées', type: 'number', default: 3, min: 1, max: 200, step: 1 },
          { id: 'cout', label: 'Coût moyen d\'une heure de travail', type: 'number', default: 45, min: 0, max: 500, step: 5, suffix: '€' },
          { id: 'semaines', label: 'Semaines travaillées par an', type: 'number', default: 46, min: 1, max: 52, step: 1 },
          { id: 'part', label: 'Part de ces tâches automatisables', type: 'range', default: 30, min: 5, max: 90, step: 5, suffix: '%' }
        ],
        compute: function (v) {
          var heuresAn = v.heures * v.personnes * v.semaines;
          var automatisees = heuresAn * (v.part / 100);
          var gain = automatisees * v.cout;
          return [
            { label: 'Gain annuel estimé', value: formatEUR(gain), main: true },
            { label: 'Heures libérées par an', value: formatNumber(automatisees) + ' h' },
            { label: 'Soit en jours de travail', value: formatNumber(automatisees / 7) + ' j' }
          ];
        }
      };
      return merge(base, overrides);
    },

    'devis': function (overrides) {
      var base = {
        key: 'devis',
        title: 'Estimez votre budget projet en 30 secondes',
        subtitle: 'Une fourchette réaliste, mise à jour instantanément.',
        ctaLabel: 'Recevoir l\'estimation détaillée',
        fields: [
          {
            id: 'projet', label: 'Type de projet', type: 'select', default: 'vitrine',
            options: [
              { value: 'vitrine', label: 'Site vitrine / showroom', low: 3000, high: 9000 },
              { value: 'ecommerce', label: 'Site e-commerce', low: 10000, high: 35000 },
              { value: 'sur-mesure', label: 'Application / outil sur-mesure', low: 30000, high: 90000 }
            ]
          },
          { id: 'options', label: 'Nombre d\'options ou intégrations supplémentaires', type: 'number', default: 1, min: 0, max: 10, step: 1, hint: 'Comptez +900 € à +2 500 € par option selon la complexité.' },
          {
            id: 'delai', label: 'Délai souhaité', type: 'select', default: 'standard',
            options: [
              { value: 'standard', label: 'Standard (4 à 8 semaines)', factor: 1 },
              { value: 'serre', label: 'Serré (moins de 4 semaines)', factor: 1.25 }
            ]
          }
        ],
        compute: function (v, config) {
          var projet = null;
          config.fields.forEach(function (f) {
            if (f.id === 'projet') projet = f.options.filter(function (o) { return o.value === v.projet; })[0];
          });
          var delai = null;
          config.fields.forEach(function (f) {
            if (f.id === 'delai') delai = f.options.filter(function (o) { return o.value === v.delai; })[0];
          });
          var low = (projet.low + v.options * 900) * delai.factor;
          var high = (projet.high + v.options * 2500) * delai.factor;
          return [
            { label: 'Budget estimé', value: formatEUR(low) + ' – ' + formatEUR(high), main: true },
            { label: 'Budget moyen', value: formatEUR((low + high) / 2) }
          ];
        }
      };
      return merge(base, overrides);
    }
  };

  function merge(base, overrides) {
    if (!overrides) return base;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    Object.keys(overrides).forEach(function (k) { out[k] = overrides[k]; });
    return out;
  }

  function readValues(config, form) {
    var values = {};
    config.fields.forEach(function (f) {
      var input = form.querySelector('[data-field="' + f.id + '"]');
      values[f.id] = input ? Number(input.value) : f.default;
    });
    return values;
  }

  function mount(target, config) {
    injectStyle();
    var root = typeof target === 'string' ? document.querySelector(target) : target;
    if (!root) throw new Error('Calcwise: cible introuvable');
    root.innerHTML = '';
    root.classList.add('cw-root');

    var card = el('div', 'cw-card');
    card.appendChild(el('h3', 'cw-title', config.title));
    card.appendChild(el('p', 'cw-sub', config.subtitle || ''));

    var form = el('form', 'cw-form');
    form.noValidate = true;
    config.fields.forEach(function (f) {
      var wrap = el('div', 'cw-field');
      var label = el('label', 'cw-label', f.label);
      label.setAttribute('for', 'cw-' + config.key + '-' + f.id);
      wrap.appendChild(label);

      var input;
      if (f.type === 'select') {
        input = el('select', 'cw-select');
        f.options.forEach(function (o) {
          var opt = el('option', null, o.label);
          opt.value = o.value;
          input.appendChild(opt);
        });
      } else {
        input = el('input', 'cw-input');
        input.type = f.type === 'range' ? 'range' : 'number';
        input.min = f.min; input.max = f.max; input.step = f.step || 1;
      }
      input.id = 'cw-' + config.key + '-' + f.id;
      input.setAttribute('data-field', f.id);
      input.value = f.default;
      wrap.appendChild(input);
      if (f.suffix) wrap.appendChild(el('div', 'cw-hint', 'Unité : ' + f.suffix));
      if (f.hint) wrap.appendChild(el('div', 'cw-hint', f.hint));
      form.appendChild(wrap);
    });
    card.appendChild(form);

    var results = el('div', 'cw-results');
    card.appendChild(results);

    function render() {
      var values = readValues(config, form);
      var items = config.compute(values, config);
      results.innerHTML = '';
      items.forEach(function (item) {
        var row = el('div', 'cw-result' + (item.main ? ' cw-main' : ''));
        row.appendChild(el('span', null, item.label));
        row.appendChild(el('strong', null, item.value));
        results.appendChild(row);
      });
    }
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    render();

    var actions = el('div', 'cw-actions');
    var leadBtn = el('button', 'cw-btn', config.ctaLabel || 'Recevoir le résultat');
    leadBtn.type = 'button';
    var copyBtn = el('button', 'cw-btn cw-secondary', 'Copier les résultats');
    copyBtn.type = 'button';
    actions.appendChild(leadBtn);
    actions.appendChild(copyBtn);
    card.appendChild(actions);

    copyBtn.addEventListener('click', function () {
      var text = config.title + '\n' + config.compute(readValues(config, form), config)
        .map(function (i) { return i.label + ' : ' + i.value; }).join('\n');
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      copyBtn.textContent = 'Copié !';
      setTimeout(function () { copyBtn.textContent = 'Copier les résultats'; }, 2000);
    });

    var lead = el('div', 'cw-lead');
    lead.style.display = 'none';
    var emailInput = el('input');
    emailInput.type = 'email';
    emailInput.placeholder = 'vous@entreprise.com';
    emailInput.setAttribute('aria-label', 'Votre email professionnel');
    var sendBtn = el('button', 'cw-btn', 'Envoyer');
    sendBtn.type = 'button';
    lead.appendChild(emailInput);
    lead.appendChild(sendBtn);
    lead.appendChild(el('p', 'cw-note', 'Votre email sert uniquement à vous transmettre l\'estimation. Aucun spam.'));
    card.appendChild(lead);

    leadBtn.addEventListener('click', function () {
      lead.style.display = lead.style.display === 'none' ? 'block' : 'none';
      if (lead.style.display === 'block') emailInput.focus();
    });

    function resultsText() {
      return config.compute(readValues(config, form), config)
        .map(function (i) { return i.label + ' : ' + i.value; }).join('\n');
    }

    sendBtn.addEventListener('click', function () {
      var email = emailInput.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        emailInput.focus();
        emailInput.style.borderColor = '#dc2626';
        return;
      }
      emailInput.style.borderColor = '#cbd5e1';
      var payload = { calculateur: config.key, email: email, resultats: resultsText() };
      var done = function () {
        lead.innerHTML = '';
        lead.appendChild(el('div', 'cw-success', 'C\'est envoyé ! Votre estimation vous a été transmise par email.'));
      };
      if (config.endpoint) {
        fetch(config.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(done).catch(function () { fallbackMailto(); });
      } else {
        fallbackMailto();
      }
      function fallbackMailto() {
        if (!config.leadEmail) { done(); return; }
        var subject = encodeURIComponent('Demande d\'estimation — ' + config.title);
        var body = encodeURIComponent(resultsText() + '\n\nContact : ' + email);
        global.location.href = 'mailto:' + config.leadEmail + '?subject=' + subject + '&body=' + body;
        done();
      }
    });

    root.appendChild(card);
    return { config: config, render: render };
  }

  function mountAll() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('[data-calcwise]').forEach(function (node) {
      var preset = presets[node.getAttribute('data-calcwise')];
      if (preset) mount(node, preset());
    });
  }

  var api = { version: '1.0.0', mount: mount, mountAll: mountAll, presets: presets, formatEUR: formatEUR };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.Calcwise = api;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountAll);
    } else {
      mountAll();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
