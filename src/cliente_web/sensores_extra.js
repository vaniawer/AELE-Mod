(function() {
  AELE.Locale.CargarMensajesExtra({
    ord: ['es', 'en'],
    bky: {
      ARD_HALL_DIGITAL: ['hay campo magnético en', 'magnetic field detected on'],
      ARD_HALL_DIGITAL_TIP: [
        'Detecta si hay un imán o campo magnético cerca (KY-024 salida DO o KY-003). Conexión: VCC/+ a 5V, GND/- a GND y DO/S a un pin digital. En KY-024 podés regular el umbral con el potenciómetro azul. Nota: en módulos KY-003 la salida suele ser activa en bajo (LOW al detectar); si se invierte, usá el bloque "no".',
        'Detects a nearby magnet or magnetic field (KY-024 DO or KY-003). Wiring: VCC/+ to 5V, GND/- to GND, DO/S to a digital pin. On KY-024 adjust sensitivity with the blue trimmer. Note: KY-003 is usually active-low (LOW when triggered); wrap with "not" if inverted.'
      ],
      ARD_HALL_ANALOG: ['nivel magnético en', 'magnetic level on'],
      ARD_HALL_ANALOG_TIP: [
        'Mide la intensidad y polaridad del campo magnético entre 0 y 1023 (KY-024 salida AO o KY-035). Conexión: VCC/+ a 5V, GND/- a GND y AO/S a un pin analógico (A0-A5). En reposo marca ~512 y sube o baja según el polo del imán.',
        'Measures magnetic field strength and polarity from 0 to 1023 (KY-024 AO or KY-035). Wiring: VCC/+ to 5V, GND/- to GND, AO/S to an analog pin (A0-A5). At rest reads ~512 and rises or drops depending on the magnet pole.'
      ],
      ARD_HALL_COMPONENT: ['sensor magnético', 'magnetic sensor'],

      ARD_POTENTIOMETER: ['valor del potenciómetro en', 'potentiometer value on'],
      ARD_POTENTIOMETER_TIP: [
        'Lee la posición de un potenciómetro entre 0 y 1023. Conexión: un extremo a 5V, el otro extremo a GND y la pata central (cursor) a un pin analógico (A0-A5). Sugerencia: usá "mapear" para convertir 0-1023 a ángulos (0-180) o brillo (0-255).',
        'Reads a potentiometer position from 0 to 1023. Wiring: outer pins to 5V and GND, center wiper pin to an analog pin (A0-A5). Tip: use "map" to scale 0-1023 into angles (0-180) or PWM brightness (0-255).'
      ],
      ARD_POT_COMPONENT: ['potenciómetro', 'potentiometer'],

      ARD_FLAME_DIGITAL: ['hay fuego en', 'flame detected on'],
      ARD_FLAME_DIGITAL_TIP: [
        'Detecta presencia de llama o luz infrarroja cercana (KY-026 salida DO). Conexión: + a 5V, G a GND y DO a un pin digital. Regulá la sensibilidad con el potenciómetro azul. Precaución: la luz solar directa o lámparas incandescentes pueden dar falsos positivos.',
        'Detects flame or nearby IR light (KY-026 DO). Wiring: + to 5V, G to GND, DO to a digital pin. Adjust threshold with the blue trimmer. Caution: direct sunlight or incandescent bulbs may trigger false positives.'
      ],
      ARD_FLAME_ANALOG: ['nivel de fuego en', 'flame level on'],
      ARD_FLAME_ANALOG_TIP: [
        'Mide la intensidad de llama o radiación infrarroja entre 0 y 1023 (KY-026 salida AO). Conexión: + a 5V, G a GND y AO a un pin analógico (A0-A5). En el KY-026 estándar el valor disminuye al acercar una llama.',
        'Measures flame/IR intensity from 0 to 1023 (KY-026 AO). Wiring: + to 5V, G to GND, AO to an analog pin (A0-A5). On standard KY-026 boards the reading decreases as a flame gets closer.'
      ],
      ARD_FLAME_COMPONENT: ['sensor de fuego', 'flame sensor'],

      ARD_LASER_EMIT: ['láser KY-008 en', 'KY-008 laser on'],
      ARD_LASER_EMIT_TIP: [
        'Enciende o apaga el módulo emisor láser KY-008. Conexión: S a un pin digital y - a GND (conectá el pin central a 5V solo si la serigrafía de tu módulo lo requiere). Precaución: no apuntar nunca a los ojos.',
        'Turns the KY-008 laser emitter module on or off. Wiring: S to a digital pin and - to GND (connect the center pin to 5V only if your board revision requires it). Caution: never aim at eyes.'
      ],
      ARD_LASER_COMPONENT: ['emisor láser', 'laser emitter'],
      HURL_IO_HALL_DIGITAL: ['sensors/campo-magnetico', 'sensors/magnetic-field'],
      HURL_IO_HALL_ANALOG: ['sensors/campo-magnetico', 'sensors/magnetic-field'],
      HURL_IO_POTENTIOMETER: ['sensors/potenciometro', 'sensors/potentiometer'],
      HURL_IO_FLAME_DIGITAL: ['sensors/fuego', 'sensors/flame'],
      HURL_IO_FLAME_ANALOG: ['sensors/fuego', 'sensors/flame'],
      HURL_IO_LASER_EMIT: ['actuers/emisor-laser', 'actuers/laser-emitter']
    }
  });

  const SENSORES = [
    {
      type: 'io_hall_digital',
      msg: 'ARD_HALL_DIGITAL',
      tip: 'ARD_HALL_DIGITAL_TIP',
      icon: 'MAGNET',
      comp: 'HALL',
      analog: false,
      keywords: ['iman', 'imán', 'magnetico', 'magnético', 'campo', 'hall', 'ky024', 'ky003', 'ky-024', 'ky-003', 'digital', 'sensor']
    },
    {
      type: 'io_hall_analog',
      msg: 'ARD_HALL_ANALOG',
      tip: 'ARD_HALL_ANALOG_TIP',
      icon: 'MAGNET',
      comp: 'HALL',
      analog: true,
      keywords: ['iman', 'imán', 'magnetico', 'magnético', 'campo', 'hall', 'ky024', 'ky035', 'ky-024', 'ky-035', 'analogico', 'analógico', 'nivel', 'sensor']
    },
    {
      type: 'io_potentiometer',
      msg: 'ARD_POTENTIOMETER',
      tip: 'ARD_POTENTIOMETER_TIP',
      icon: 'speed',
      comp: 'POT',
      analog: true,
      keywords: ['potenciometro', 'potenciómetro', 'perilla', 'dial', 'resistencia', 'analogico', 'analógico', 'control', 'sensor']
    },
    {
      type: 'io_flame_digital',
      msg: 'ARD_FLAME_DIGITAL',
      tip: 'ARD_FLAME_DIGITAL_TIP',
      icon: 'FLAME',
      comp: 'FLAME',
      analog: false,
      keywords: ['fuego', 'llama', 'incendio', 'flama', 'ky026', 'ky-026', 'digital', 'sensor']
    },
    {
      type: 'io_flame_analog',
      msg: 'ARD_FLAME_ANALOG',
      tip: 'ARD_FLAME_ANALOG_TIP',
      icon: 'FLAME',
      comp: 'FLAME',
      analog: true,
      keywords: ['fuego', 'llama', 'incendio', 'flama', 'ky026', 'ky-026', 'analogico', 'analógico', 'nivel', 'sensor']
    }
  ];

  const agregarAListas = function(listas, tipo) {
    for (let i = 0; i < listas.length; i++) {
      if (Array.isArray(listas[i]) && !listas[i].includes(tipo)) {
        listas[i].push(tipo);
      }
    }
  };

  AELE.BKY.Bridge.definirBloques(SENSORES.map(function(s) {
    return {
      type: s.type,
      message0: '%1 %{BKY_' + s.msg + '} %2',
      args0: [
        AELE.BKY.Extensiones.img(s.icon),
        { type: 'input_value', name: 'PIN' }
      ],
      output: true,
      inputsInline: true,
      style: 'sensores',
      tooltip: '%{BKY_' + s.tip + '}'
    };
  }));

  SENSORES.forEach(function(s) {
    AELE.Arduino.componentes[s.comp] = { gen: 'M' };
    AELE.Arduino.claveInstaciaPorTipoBloque[s.type] = s.comp;
    AELE.bloques[s.type] = {
      json_attrs: [{ input: 'PIN', toolbox: s.analog ? 'io_pin_analog' : 'io_pin_digital' }],
      keywords: s.keywords
    };
    agregarAListas([AELE.BKY.Toolbox.bloquesDeSensores, AELE.BKY.Toolbox.bloquesQueUsanPines], s.type);
    TIPOS.tipoSalida[s.type] = s.analog ? TIPOS.ENTERO : TIPOS.BINARIO;
    TIPOS.tiposInput[s.type] = [{ k: 'PIN', t: s.analog ? 'PIN_ANALOGICO_C' : 'PIN_DIGITAL_C' }];
    AELE.Arduino.Setup.bloques[s.type] = function(block) {
      AELE.Arduino.Setup.uso_pin(block, 'INPUT', s.comp, AELE.Arduino.Setup.obtenerPin(block, 'PIN'));
    };
    AELE.Arduino.Dependencias.bloques[s.type] = {
      SETUP: AELE.Arduino.Dependencias.setupRequiereCodigoDeHijos(['PIN'])
    };
    AELE.Generador[s.type] = function(block) {
      const pin = AELE.Arduino.Setup.obtenerPin(block, 'PIN');
      return [
        (s.analog ? 'analogRead(' : 'digitalRead(') + pin + ')',
        AELE.Generador.ORDER_UNARY_POSTFIX
      ];
    };
  });

  // Actuador: Emisor láser KY-008 (digital)
  AELE.BKY.Bridge.definirBloques([{
    type: 'io_laser_emit',
    message0: '%1 %2 %{BKY_ARD_LASER_EMIT} %3',
    args0: [
      AELE.BKY.Extensiones.img('LED_HIGH'),
      {
        type: 'field_dropdown',
        name: 'STATE',
        options: function() {
          return [
            [AELE.BKY.Bridge.msg('ARD_SWITCH_ON'), 'HIGH'],
            [AELE.BKY.Bridge.msg('ARD_SWITCH_OFF'), 'LOW']
          ];
        }
      },
      { type: 'input_value', name: 'PIN' }
    ],
    previousStatement: true,
    nextStatement: true,
    inputsInline: true,
    style: 'actuadores',
    tooltip: '%{BKY_ARD_LASER_EMIT_TIP}'
  }]);

  AELE.Arduino.componentes.LASER = { gen: 'M' };
  AELE.Arduino.claveInstaciaPorTipoBloque.io_laser_emit = 'LASER';
  AELE.bloques.io_laser_emit = {
    json_attrs: [{ input: 'PIN', toolbox: 'io_pin_digital' }],
    keywords: ['laser', 'láser', 'emisor', 'ky008', 'ky-008', 'luz', 'digital', 'actuador', 'salida']
  };
  agregarAListas([
    AELE.BKY.Toolbox.bloquesDeActuadores,
    AELE.BKY.Toolbox.bloquesDeComandos,
    AELE.BKY.Toolbox.bloquesQueUsanPines
  ], 'io_laser_emit');
  TIPOS.tiposInput.io_laser_emit = [{ k: 'PIN', t: 'PIN_DIGITAL_C' }];
  AELE.Arduino.Setup.bloques.io_laser_emit = function(block) {
    AELE.Arduino.Setup.uso_pin(block, 'OUTPUT', 'LASER', AELE.Arduino.Setup.obtenerPin(block, 'PIN'));
  };
  AELE.Arduino.Dependencias.bloques.io_laser_emit = {
    SETUP: AELE.Arduino.Dependencias.setupRequiereCodigoDeHijos(['PIN'])
  };
  AELE.Generador.io_laser_emit = function(block) {
    const pin = AELE.Arduino.Setup.obtenerPin(block, 'PIN');
    return 'digitalWrite(' + pin + ', ' + block.getFieldValue('STATE') + ');\n';
  };
})();
