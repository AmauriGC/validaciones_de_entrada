(() => {
  const el = (id) => document.getElementById(id);

  const presetSelect = el('regexPreset');
  const presetPattern = el('regexPattern');
  const presetTest = el('regexTest');
  const presetStatus = el('regexStatus');

  const customPattern = el('customRegexPattern');
  const customFlags = el('customRegexFlags');
  const customTest = el('customRegexTest');
  const customStatus = el('customRegexStatus');

  const codePatterns = el('codePatterns');
  const codeForms = el('codeForms');
  const codeHtml = el('codeHtml');

  const notes = el('workshopNotes');
  const btnSaveNotes = el('saveNotes');
  const btnClearNotes = el('clearNotes');

  if (!presetSelect) return; // página sin taller

  const PRESETS = {
    NOMBRE_PATTERN: {
      label: 'Nombre (letras y espacios, 3–50)',
      pattern: '^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,50}$',
      title: 'Solo letras y espacios (3 a 50 caracteres)',
      fieldName: 'nombre',
      widget: 'TextInput',
      example: 'Cristian Gómez',
      error: 'Solo letras y espacios (3 a 50).',
    },
    CURP_PATTERN: {
      label: 'CURP (18, MAYÚSCULAS)',
      pattern: '^[A-Z][AEIOUX][A-Z]{2}\\d{6}[HM][A-Z]{5}[0-9A-Z]\\d$',
      title: 'CURP de 18 caracteres en MAYÚSCULAS',
      fieldName: 'curp',
      widget: 'TextInput',
      example: 'GOCC050221HDFRRL09',
      error: 'CURP inválida. Debe ser de 18 caracteres en MAYÚSCULAS.',
    },
    RFC_PATTERN: {
      label: 'RFC (13, MAYÚSCULAS)',
      pattern: '^[A-ZÑ&]{4}\\d{6}[A-Z0-9]{3}$',
      title: 'RFC: 4 letras, 6 números, 3 alfanuméricos (MAYÚSCULAS)',
      fieldName: 'rfc',
      widget: 'TextInput',
      example: 'GOCC050221XXX',
      error: 'RFC inválido. Revisa el formato y usa MAYÚSCULAS.',
    },
    DIRECCION_PATTERN: {
      label: 'Dirección (5–120, símbolos comunes)',
      pattern: '^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9.,#\\- ]{5,120}$',
      title: '5 a 120 caracteres. Letras, números y . , # -',
      fieldName: 'direccion',
      widget: 'TextInput',
      example: 'Av. Universidad #100, Col. Centro',
      error: 'Dirección inválida (solo letras, números y . , # -).',
    },
  };

  // Populate select
  presetSelect.innerHTML = Object.entries(PRESETS)
    .map(([key, v]) => `<option value="${key}">${v.label}</option>`)
    .join('');

  function safeSetStatus(target, ok, message) {
    target.classList.remove('text-success', 'text-danger', 'text-body-secondary');
    target.classList.add(ok ? 'text-success' : 'text-danger');
    target.textContent = message;
  }

  function renderSnippets(presetKey) {
    const p = PRESETS[presetKey];
    if (!p) return;

    const pyPatternLine = `${presetKey} = r"${p.pattern.replaceAll('\\\\', '\\\\')}"`;

    codePatterns.textContent = `# validaciones/patterns.py\n${pyPatternLine}`;

    codeForms.textContent = `# validaciones/forms.py (ejemplo didáctico)\n` +
      `from django import forms\nimport re\nfrom .patterns import ${presetKey}\n\n` +
      `class MiForm(forms.Form):\n` +
      `    ${p.fieldName} = forms.CharField(\n` +
      `        widget=forms.${p.widget}(attrs={\n` +
      `            "class": "form-control",\n` +
      `            "pattern": ${presetKey},\n` +
      `            "title": "${p.title}",\n` +
      `        })\n` +
      `    )\n\n` +
      `    def clean_${p.fieldName}(self):\n` +
      `        data = self.cleaned_data["${p.fieldName}"].strip()\n` +
      `        if not re.fullmatch(${presetKey}, data):\n` +
      `            raise forms.ValidationError("${p.error}")\n` +
      `        return data\n`;

    codeHtml.textContent = `<!-- HTML (frontend) -->\n` +
      `<input name="${p.fieldName}" class="form-control"\n` +
      `       pattern="${p.pattern}"\n` +
      `       title="${p.title}"\n` +
      `       required />`;
  }

  function validatePreset() {
    const presetKey = presetSelect.value;
    const p = PRESETS[presetKey];
    if (!p) return;

    presetPattern.value = p.pattern;
    if (!presetTest.value) presetTest.value = p.example;

    let re;
    try {
      re = new RegExp(p.pattern);
    } catch {
      safeSetStatus(presetStatus, false, 'Regex inválido (no compila en JS).');
      return;
    }

    const ok = re.test(presetTest.value);
    safeSetStatus(presetStatus, ok, ok ? 'Coincide (válido)' : 'No coincide (inválido)');

    renderSnippets(presetKey);
  }

  function validateCustom() {
    // La sección "custom regex" es opcional; si no existe, no hacemos nada.
    if (!customPattern || !customFlags || !customTest || !customStatus) return;
    const pattern = (customPattern.value || '').trim();
    const flags = (customFlags.value || '').trim();

    if (!pattern) {
      customStatus.classList.remove('text-success', 'text-danger');
      customStatus.classList.add('text-body-secondary');
      customStatus.textContent = 'Escribe un regex para probarlo.';
      return;
    }

    let re;
    try {
      re = new RegExp(pattern, flags);
    } catch (e) {
      safeSetStatus(customStatus, false, `No compila: ${e.message}`);
      return;
    }

    const ok = re.test(customTest.value || '');
    safeSetStatus(customStatus, ok, ok ? 'Coincide (válido)' : 'No coincide (inválido)');
  }

  // Notes (localStorage)
  const NOTES_KEY = 'aurora-workshop-notes-v1';

  function loadNotes() {
    const value = localStorage.getItem(NOTES_KEY);
    if (value && notes) notes.value = value;
  }

  function saveNotes() {
    if (!notes) return;
    localStorage.setItem(NOTES_KEY, notes.value || '');
  }

  function clearNotes() {
    if (!notes) return;
    notes.value = '';
    localStorage.removeItem(NOTES_KEY);
  }

  presetSelect.addEventListener('change', () => {
    presetTest.value = '';
    validatePreset();
  });

  presetTest.addEventListener('input', validatePreset);

  if (customPattern && customFlags && customTest && customStatus) {
    customPattern.addEventListener('input', validateCustom);
    customFlags.addEventListener('input', validateCustom);
    customTest.addEventListener('input', validateCustom);
  }

  btnSaveNotes?.addEventListener('click', saveNotes);
  btnClearNotes?.addEventListener('click', clearNotes);

  loadNotes();
  validatePreset();
  validateCustom();
})();
