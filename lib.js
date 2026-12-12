// Amer Karim EM Spectrum - which band a wavelength belongs to, its frequency, and what it is used for (no DOM)
(function (root) {
  'use strict';

  var C = 3e8;   // m/s

  // The bands in order, longest wavelength first. min and max are in metres.
  var BANDS = [
    { key: 'radio', name: 'radio waves', nameAr: 'موجات الراديو', min: 1e-1, max: Infinity,
      uses: 'البث الإذاعي والتلفزيوني والاتصالات اللاسلكية', danger: 'بتعدي من الجسم من غير ضرر معروف عند الشدة العادية' },
    { key: 'microwave', name: 'microwaves', nameAr: 'الموجات الدقيقة', min: 1e-3, max: 1e-1,
      uses: 'أفران الميكروويف وشبكات الموبايل والرادار والأقمار الصناعية', danger: 'بتسخّن الأنسجة، والجرعات العالية مضرة' },
    { key: 'infrared', name: 'infrared', nameAr: 'الأشعة تحت الحمراء', min: 7e-7, max: 1e-3,
      uses: 'أجهزة التحكم عن بعد والتصوير الحراري وكاميرات الرؤية الليلية', danger: 'بتحرق الجلد لو التعرض طويل' },
    { key: 'visible', name: 'visible light', nameAr: 'الضوء المرئي', min: 4e-7, max: 7e-7,
      uses: 'الرؤية والتصوير والإضاءة', danger: 'الضوء القوي جداً بيضر العين' },
    { key: 'ultraviolet', name: 'ultraviolet', nameAr: 'الأشعة فوق البنفسجية', min: 1e-8, max: 4e-7,
      uses: 'تعقيم الأدوات والمياه وصناعة فيتامين د في الجلد', danger: 'بتحرق الجلد وبتضر العين وبتسبب سرطان الجلد' },
    { key: 'xray', name: 'X-rays', nameAr: 'أشعة إكس', min: 1e-11, max: 1e-8,
      uses: 'تصوير العظام والأسنان وفحص الحقائب', danger: 'بتأين الخلايا وبتضر الأنسجة الحية' },
    { key: 'gamma', name: 'gamma rays', nameAr: 'أشعة جاما', min: 0, max: 1e-11,
      uses: 'علاج الأورام وتعقيم المعدات الطبية', danger: 'أخطر إشعاع مؤين، بيقتل الخلايا وبيسيب تلف في المادة الوراثية' }
  ];

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e6) / 1e6; }

  // Which band a wavelength sits in. The bands are read longest first, and a wavelength sitting exactly
  // on a boundary belongs to the longer band, so 400 nm is the violet edge of visible light.
  function bandFor(wavelengthM) {
    var w = positive(wavelengthM, 'الطول الموجي');
    for (var i = 0; i < BANDS.length; i++) {
      if (w >= BANDS[i].min && w <= BANDS[i].max) return BANDS[i];
    }
    throw new Error('الطول الموجي ده مش داخل في أي نطاق محفوظ');
  }

  // v = f lambda with v = c, so the frequency from a wavelength and back.
  function frequency(wavelengthM) {
    return tidy(C / positive(wavelengthM, 'الطول الموجي'));
  }
  function wavelength(frequencyHz) {
    return C / positive(frequencyHz, 'التردد');
  }

  // The whole description in one call, for the page.
  function describe(wavelengthM) {
    var w = positive(wavelengthM, 'الطول الموجي');
    var band = bandFor(w);
    return {
      wavelength: w,
      frequency: frequency(w),
      band: band.key,
      name: band.name,
      nameAr: band.nameAr,
      uses: band.uses,
      danger: band.danger
    };
  }

  // The bands with the wavelength range of each written out, for the reference table.
  function table() {
    return BANDS.map(function (b) {
      return {
        key: b.key,
        nameAr: b.nameAr,
        name: b.name,
        from: b.min,
        to: b.max
      };
    });
  }

  var api = {
    C: C,
    BANDS: BANDS,
    bandFor: bandFor,
    frequency: frequency,
    wavelength: wavelength,
    describe: describe,
    table: table
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.EMSpectrum = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);