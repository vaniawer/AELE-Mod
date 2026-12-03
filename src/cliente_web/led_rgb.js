// shortcut: asume LED RGB de cátodo común (0=apagado, 255=máximo); para ánodo común invertir con 255 - val.
(function() {
  const CANALES = ['R', 'G', 'B'];
  const PINES_DEFAULT = { R: '9', G: '10', B: '11' };

  AELE.Locale.CargarMensajesExtra({
    ord: ['es', 'en'],
    bky: {
      ARD_LED_RGB: ['Encender LED RGB', 'Set RGB LED'],
      ARD_LED_RGB_R: ['Rojo', 'Red'],
      ARD_LED_RGB_G: ['Verde', 'Green'],
      ARD_LED_RGB_B: ['Azul', 'Blue'],
      ARD_LED_RGB_TIP: [
        'Enciende un LED RGB (cátodo común) ajustando la intensidad (0 a 255) de cada color en sus pines PWM.',
        'Controls a common-cathode RGB LED by setting each color intensity (0 to 255) on its PWM pins.'
      ],
      ARD_LED_RGB_COMPONENT: ['LED RGB', 'RGB LED'],
      HURL_IO_LED_RGB: ['actuers/led-rgb', 'actuers/rgb-led']
    }
  });

  AELE.BKY.Bridge.definirBloques([{
    type: 'io_led_rgb',
    message0: '%1 %{BKY_ARD_LED_RGB} %2',
    args0: [
      AELE.BKY.Extensiones.img('LED_HIGH'),
      { type: 'input_dummy' }
    ],
    message1: '%{BKY_ARD_LED_RGB_R} %1 %{BKY_ARD_PIN_ON} %2 %3',
    args1: [
      { type: 'input_value', name: 'VAL_R' },
      { type: 'input_value', name: 'PIN_R' },
      { type: 'input_dummy' }
    ],
    message2: '%{BKY_ARD_LED_RGB_G} %1 %{BKY_ARD_PIN_ON} %2 %3',
    args2: [
      { type: 'input_value', name: 'VAL_G' },
      { type: 'input_value', name: 'PIN_G' },
      { type: 'input_dummy' }
    ],
    message3: '%{BKY_ARD_LED_RGB_B} %1 %{BKY_ARD_PIN_ON} %2',
    args3: [
      { type: 'input_value', name: 'VAL_B' },
      { type: 'input_value', name: 'PIN_B' }
    ],
    previousStatement: true,
    nextStatement: true,
    inputsInline: true,
    style: 'actuadores',
    tooltip: '%{BKY_ARD_LED_RGB_TIP}'
  }]);

  AELE.Arduino.componentes.LED_RGB = { gen: 'M' };
  AELE.Arduino.claveInstaciaPorTipoBloque.io_led_rgb = 'LED_RGB';

  AELE.bloques.io_led_rgb = {
    json_attrs: CANALES.reduce(function(attrs, c) {
      attrs.push({ input: 'VAL_' + c, bloque: AELE.BKY.Bloques.jsonNumero(0) });
      attrs.push({
        input: 'PIN_' + c,
        bloque: { tipo: 'io_pin_pwm', force_pin: true, attrs: [{ campo: 'PIN', valor: PINES_DEFAULT[c] }] }
      });
      return attrs;
    }, []),
    keywords: ['led', 'rgb', 'color', 'rojo', 'verde', 'azul', 'luz', 'diodo', 'pwm', 'actuador', 'salida', 'red', 'green', 'blue']
  };

  [
    AELE.BKY.Toolbox.bloquesDeActuadores,
    AELE.BKY.Toolbox.bloquesDeComandos,
    AELE.BKY.Toolbox.bloquesQueUsanPines
  ].forEach(function(lista) {
    if (Array.isArray(lista) && !lista.includes('io_led_rgb')) {
      lista.push('io_led_rgb');
    }
  });

  TIPOS.tiposInput.io_led_rgb = function() {
    const msgNumero = [
      TIPOS.Errores.Salida(AELE.BKY.Bridge.msg('TIPOS_NUMERO1')),
      TIPOS.Errores.Salida(AELE.BKY.Bridge.msg('TIPOS_ENTERO1'))
    ];
    return CANALES.reduce(function(res, c) {
      res.push({ k: 'PIN_' + c, t: 'PIN_PWM_C' });
      res.push({ k: 'VAL_' + c, t: 'ENTERO', msg: msgNumero });
      return res;
    }, []);
  };

  TIPOS.tipadoExtra.io_led_rgb = function(tipos) {
    for (let i = 0; i < CANALES.length; i++) {
      const k = 'VAL_' + CANALES[i];
      if (!TIPOS.fallo(tipos[k]) &&
          tipos[k] == TIPOS.ENTERO &&
          AELE.BKY.Verificaciones.valor_pwm_fuera_de_rango(this.getInputTargetBlock(k))) {
        AELE.BKY.advertencia(this, 'RANGE_PWM_' + k, AELE.BKY.Bridge.msg('ARD_ANALOGWRITE_RANGE_WARN'));
      }
    }
  };

  AELE.Arduino.Setup.bloques.io_led_rgb = function(block) {
    let requiereBoom = false;
    for (let i = 0; i < CANALES.length; i++) {
      const c = CANALES[i];
      const pin = AELE.Arduino.Setup.obtenerPin(block, 'PIN_' + c);
      AELE.Arduino.Setup.uso_pin(block, 'OUTPUT', 'LED_RGB@' + c, pin, 'LED_RGB_' + c);
      if (AELE.BKY.Verificaciones.valor_bloque_numero(block.getInputTargetBlock('VAL_' + c)) === null) {
        requiereBoom = true;
      }
    }
    if (requiereBoom) {
      AELE.Arduino.Setup.usoBoom();
    }
  };

  AELE.Arduino.Dependencias.bloques.io_led_rgb = {
    SETUP: AELE.Arduino.Dependencias.setupRequiereCodigoDeHijos(['PIN_R', 'PIN_G', 'PIN_B'])
  };

  AELE.Generador.io_led_rgb = function(block) {
    return CANALES.map(function(c) {
      const pin = AELE.Arduino.Setup.obtenerPin(block, 'PIN_' + c);
      const val = AELE.Arduino.Generador.argumentoConValidacionNumero(
        block, 'VAL_' + c, 'validar_pwm', AELE.Generador.ORDER_NONE
      );
      return 'analogWrite(' + pin + ', ' + val + ');\n';
    }).join('');
  };
})();
