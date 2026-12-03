// Fix 1: AelE 1.3.0 omite keywords_sound_analog en io_analog_sensor ("nivel de ruido en").
if (typeof AELE !== 'undefined' && AELE.bloques && AELE.bloques.io_analog_sensor) {
  AELE.bloques.io_analog_sensor.keywords_sound_analog = [
    'nivel', 'sonido', 'ruido', 'micrófono', 'entorno', 'analógico', 'analog'
  ];
}

// Fix 2: CargarExtraBlockly/UI en el bundle hacen return tras la primera extensión;
// iterar todas permite combinar mensajes de led_rgb.js, sensores_extra.js y /extra.js.
if (typeof AELE !== 'undefined' && AELE.Locale) {
  AELE.Locale.CargarExtraBlockly = function(lang) {
    for (let i = 0; i < AELE.Locale.extra.length; i++) {
      const ext = AELE.Locale.extra[i];
      if ('bky' in ext) {
        const idx = ext.ord.indexOf(lang);
        if (idx >= 0) {
          AELE.Locale.AgregarMensajesBky(AELE.Locale.RecogerMensajes(ext.bky, idx));
        }
      }
    }
  };
  AELE.Locale.CargarExtraUI = function(lang) {
    for (let i = 0; i < AELE.Locale.extra.length; i++) {
      const ext = AELE.Locale.extra[i];
      if ('ui' in ext) {
        const idx = ext.ord.indexOf(lang);
        if (idx >= 0) {
          AELE.Locale.AgregarMensajesUi(AELE.Locale.RecogerMensajes(ext.ui, idx));
        }
      }
    }
  };
}
