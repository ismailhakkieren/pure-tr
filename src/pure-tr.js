/*!
 * pure-tr
 * Pure CSS (Yahoo) için Türkçe yardımcı — form validation Türkçeleştirme
 * (c) 2026 İsmail Hakkı Eren — MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PureTR = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var strings = {
    requiredField: 'Bu alan zorunludur',
    invalidEmail: 'Geçerli bir e-posta adresi giriniz',
    invalidUrl: 'Geçerli bir URL giriniz',
    invalidNumber: 'Geçerli bir sayı giriniz',
    tooShort: 'Çok kısa',
    tooLong: 'Çok uzun',
    submit: 'Gönder',
    cancel: 'İptal',
    reset: 'Sıfırla',
    search: 'Ara',
    menu: 'Menü'
  };

  function setupValidationMessages(form) {
    if (!form) return;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('invalid', function () {
        var v = field.validity;
        if (v.valueMissing) field.setCustomValidity(strings.requiredField);
        else if (v.typeMismatch && field.type === 'email') field.setCustomValidity(strings.invalidEmail);
        else if (v.typeMismatch && field.type === 'url') field.setCustomValidity(strings.invalidUrl);
        else if (v.tooShort) field.setCustomValidity(strings.tooShort);
        else if (v.tooLong) field.setCustomValidity(strings.tooLong);
        else field.setCustomValidity('');
      });
      field.addEventListener('input', function () { field.setCustomValidity(''); });
    });
  }

  function autoInit() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('form.pure-form').forEach(setupValidationMessages);
      });
    } else {
      document.querySelectorAll('form.pure-form').forEach(setupValidationMessages);
    }
  }

  return { strings: strings, setupValidationMessages: setupValidationMessages, autoInit: autoInit };
});
