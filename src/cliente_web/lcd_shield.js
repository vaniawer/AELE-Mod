(function() {
  const PINES_SHIELD_LCD = ['8', '9', '4', '5', '6', '7'];

  AELE.Locale.CargarMensajesExtra({
    ord: ['es', 'en'],
    bky: {
      ARD_BTN_NONE: ['ninguno', 'none'],
      ARD_LCD_SHIELD_COMPONENT: ['shield LCD', 'LCD shield'],
      ARD_LCD_SHIELD_TIP: [
        'Imprime texto en el display 16x2 del shield LCD (pines fijos RS=8, EN=9, D4-D7=4-7; no requiere bloque de configuración).',
        'Prints text on the 16x2 LCD shield display (fixed pins RS=8, EN=9, D4-D7=4-7; no setup block needed).'
      ],
      ARD_LCD_SHIELD_BTN_TIP: [
        'Devuelve si un determinado botón del shield LCD está siendo presionado (o ninguno), leyendo el pin A0 sin necesidad de bloque de configuración.',
        'Determines if a button of the LCD shield is being pressed (or none), reading pin A0 with no extra setup block needed.'
      ],
      HURL_LCD_SHIELD_BTN: ['sensors/boton-de-shield-lcd', 'sensors/lcd-shield-button']
    }
  });

  const agregarUnicos = function(lista, items) {
    if (!Array.isArray(lista)) {
      return;
    }
    for (let i = 0; i < items.length; i++) {
      if (!lista.includes(items[i])) {
        lista.push(items[i]);
      }
    }
  };

  AELE.Arduino.componentes.LCD_SHIELD = { gen: 'M' };
  AELE.Arduino.claveInstaciaPorTipoBloque.lcd_shield = 'LCD_SHIELD';
  AELE.Arduino.claveInstaciaPorTipoBloque.lcd_shield_clear = 'LCD_SHIELD';
  AELE.Arduino.claveInstaciaPorTipoBloque.lcd_shield_btn = 'LCD_SHIELD';

  if (AELE.bloques.lcd_shield) {
    agregarUnicos(AELE.bloques.lcd_shield.keywords, ['escudo', 'keypad']);
  }
  if (AELE.bloques.lcd_shield_clear) {
    agregarUnicos(AELE.bloques.lcd_shield_clear.keywords, ['escudo', 'keypad']);
  }
  if (AELE.bloques.lcd_shield_btn) {
    agregarUnicos(AELE.bloques.lcd_shield_btn.keywords, [
      'escudo', 'keypad', 'teclado', 'arriba', 'abajo', 'izquierda', 'derecha', 'select', 'ninguno'
    ]);
  }
  agregarUnicos(AELE.BKY.Toolbox.bloquesDeSensores, ['lcd_shield_btn']);

  const reservarPinesLCD = function(block) {
    for (let i = 0; i < PINES_SHIELD_LCD.length; i++) {
      const pin = PINES_SHIELD_LCD[i];
      AELE.Arduino.Setup.uso_pin(block, 'OTHER', 'LCD_SHIELD', pin, 'LCD_SHIELD_' + pin);
    }
  };

  // Corrige la generación de funciones auxiliares de shield_lcd:
  // en el bundle original, lcd_necesitoPrint/lcd_necesitoPrintAt solo miraban bloques "lcd" y omitían "lcd_shield".
  AELE.Arduino.Setup.codigoAuxiliar.shield_lcd = function() {
    const varName = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd', 'AUX_VAR');
    const usaPrint = AELE.BKY.Verificaciones.hayAlgun(AELE.BKY.Workspace.actual, 'lcd_shield');

    if (usaPrint) {
      const fnMove = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_move', 'AUX_PROC');
      AELE.Arduino.Setup.funcionAuxiliar(
        fnMove,
        'void ' + fnMove + '(LiquidCrystal lcd, int x, int y) {\n  lcd.setCursor(x, y);\n}'
      );

      const fnPrint = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_print', 'AUX_PROC');
      AELE.Arduino.Setup.funcionAuxiliar(
        fnPrint,
        'void ' + fnPrint + '(LiquidCrystal lcd, String text) {\n' +
        (AELE.Arduino.Generador.caracteresExtendidosDisplay()
          ? AELE.Arduino.Setup.codigoAuxiliar.lcd_print_extendido()
          : '  lcd.print(text);\n') +
        '}'
      );

      const fnPrintAt = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_print_at', 'AUX_PROC');
      AELE.Arduino.Setup.funcionAuxiliar(
        fnPrintAt,
        'void ' + fnPrintAt + '(LiquidCrystal lcd, int x, int y, String text) {\n  ' +
        fnMove + '(lcd, x, y);\n  ' +
        fnPrint + '(lcd, text);\n}'
      );
    }

    AELE.Arduino.Setup.inicializarVariableGlobalAuxiliar(
      'LiquidCrystal',
      varName + '(8, 9, 4, 5, 6, 7)'
    );

    let setupCode = '  ' + varName + '.begin(16, 2);\n';
    if (usaPrint && AELE.Arduino.Generador.caracteresExtendidosDisplay()) {
      let idx = 0;
      for (const letra in AELE.Arduino.Setup.codigoAuxiliar.caracteresExtendidos) {
        setupCode += '  ' + varName + '.createChar(' + idx + ', ' +
          AELE.Arduino.Setup.nombreEnCodigo('caracter_' + letra, 'AUX_VAR') + ');\n';
        idx++;
      }
    }
    AELE.Arduino.Setup.addSetupCode('shield_lcd', setupCode);
  };

  AELE.Arduino.Setup.bloques.lcd_shield = function(block) {
    AELE.BKY.Verificaciones.lcd_coordenadas_validas(block);
    reservarPinesLCD(block);
    AELE.Arduino.Setup.usoShieldLCD();
    if (
      AELE.BKY.Verificaciones.valor_bloque_numero(block.getInputTargetBlock('X')) === null ||
      AELE.BKY.Verificaciones.valor_bloque_numero(block.getInputTargetBlock('Y')) === null
    ) {
      AELE.Arduino.Setup.usoBoom();
    }
  };

  AELE.Arduino.Setup.bloques.lcd_shield_clear = function(block) {
    reservarPinesLCD(block);
    AELE.Arduino.Setup.usoShieldLCD();
  };

  const origLcdCoord = AELE.BKY.Verificaciones.lcd_coordenadas_validas;
  AELE.BKY.Verificaciones.lcd_coordenadas_validas = function(block) {
    if (block.type === 'lcd_shield') {
      AELE.BKY.Verificaciones.coordenadas_validas(block, { w: 16, h: 2 });
      return;
    }
    origLcdCoord(block);
  };

  AELE.Generador.lcd_shield = function(block) {
    const varName = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd', 'AUX_VAR');
    const fnPrintAt = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_print_at', 'AUX_PROC');
    const col = AELE.Arduino.Generador.argumentoConValidacionNumero(
      block,
      'X',
      { k: 'validar_columna', dic: { MAX: 16 }, attrs: { MAX: 16 } },
      AELE.Generador.ORDER_ADDITIVE,
      {
        val: function(n) { return n - 1; },
        postVal: function(n) { return n + '-1'; }
      }
    );
    const row = AELE.Arduino.Generador.argumentoConValidacionNumero(
      block,
      'Y',
      { k: 'validar_fila', dic: { MAX: 2 }, attrs: { MAX: 2 } },
      AELE.Generador.ORDER_ADDITIVE,
      {
        val: function(n) { return n - 1; },
        postVal: function(n) { return n + '-1'; }
      }
    );
    let text = AELE.Generador.valueToCode(block, 'TEXT', AELE.Generador.ORDER_NONE);
    const tipo = AELE.Arduino.Generador.tipoOperando(block, 'TEXT');
    if (TIPOS.distintos(tipo, TIPOS.TEXTO)) {
      text = AELE.Arduino.Generador.convertirAString(tipo, text);
    }
    return fnPrintAt + '(' + varName + ', ' + col + ', ' + row + ', ' + text + ');\n';
  };

  // Redefine lcd_shield_btn para agregar la opción "ninguno" ('5') y corregir su tipado y generador
  // usando la lógica y umbrales de escudolcdbase.txt.
  AELE.BKY.Bridge.definirBloques([{
    type: 'lcd_shield_btn',
    message0: '%1 %{BKY_ARD_LCD_SHIELD_BTN1} %2 %{BKY_ARD_LCD_SHIELD_BTN2}',
    args0: [
      AELE.BKY.Extensiones.img('lcd'),
      {
        type: 'field_dropdown',
        name: 'BTN',
        options: function() {
          return [
            [AELE.BKY.Bridge.msg('ARD_BTN_UP'), '0'],
            [AELE.BKY.Bridge.msg('ARD_BTN_DOWN'), '1'],
            [AELE.BKY.Bridge.msg('ARD_BTN_LEFT'), '2'],
            [AELE.BKY.Bridge.msg('ARD_BTN_RIGHT'), '3'],
            [AELE.BKY.Bridge.msg('ARD_BTN_SELECT'), '4'],
            [AELE.BKY.Bridge.msg('ARD_BTN_NONE'), '5']
          ];
        }
      }
    ],
    output: true,
    style: 'sensores',
    tooltip: '%{BKY_ARD_LCD_SHIELD_BTN_TIP}'
  }]);

  TIPOS.tipoSalida.lcd_shield_btn = TIPOS.BINARIO;

  AELE.Arduino.Setup.codigoAuxiliar.shield_lcd_btn = function() {
    const fn = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_leer_boton', 'AUX_PROC');
    AELE.Arduino.Setup.funcionAuxiliar(
      fn,
      'int ' + fn + '() {\n' +
      '  int adc_key_in = analogRead(A0);\n' +
      '  if (adc_key_in > 900) return 5;\n' +
      '  if (adc_key_in < 50) return 3;\n' +
      '  if (adc_key_in < 250) return 0;\n' +
      '  if (adc_key_in < 450) return 1;\n' +
      '  if (adc_key_in < 650) return 2;\n' +
      '  if (adc_key_in < 850) return 4;\n' +
      '  return 5;\n' +
      '}'
    );
  };

  AELE.Arduino.Setup.bloques.lcd_shield_btn = function(block) {
    AELE.Arduino.Setup.uso_pin(block, 'INPUT', 'LCD_SHIELD', 'A0', 'LCD_SHIELD_A0');
    AELE.Arduino.Setup.agregarCodigoAuxiliar(function() {
      AELE.Arduino.Setup.codigoAuxiliar.shield_lcd_btn();
    });
  };

  AELE.Generador.lcd_shield_btn = function(block) {
    const fn = AELE.Arduino.Setup.nombreEnCodigo('shield_lcd_leer_boton', 'AUX_PROC');
    return [fn + '() == ' + block.getFieldValue('BTN'), AELE.Generador.ORDER_EQUALITY];
  };
})();
