LANG = 'en';

document.write(`<script src="/cliente_web/meta.js"></script>\n`);
document.write(`<script src="/cliente_web/AELE.js"></script>\n`);
document.write(`<script src="/cliente_web/logger.js"></script>\n`);
document.write(`<script src="/blockly/blockly_compressed.js"></script>\n`);
document.write(`<script src="/blockly/blocks_compressed.js"></script>\n`);
document.write(`<script src="/blockly/arduino_compressed.js"></script>\n`);
document.write(`<script src="/blockly/msg/js/${LANG}.js"></script>\n`);
document.write(`<script>AELE.Locale.LANG = LANG;</script>\n`);
document.write(`<script src="/cliente_web/fix_search.js"></script>\n`);
document.write(`<script src="/cliente_web/led_rgb.js"></script>\n`);
document.write(`<script src="/cliente_web/sensores_extra.js"></script>\n`);
document.write(`<script src="/cliente_web/lcd_shield.js"></script>\n`);

Main = {redimensionar: function() {}};

window.addEventListener('load', function() {

  AELE.BKY.inicializar();

  AELE.Arduino.Placas.inicializar({uno:{"name": "Arduino Uno", "description": "Arduino Uno standard compatible board", "compilerFlag": "arduino:avr:uno", "img": "uno", "analogPins": [{"type": "A", "from": 0, "to": 5}], "digitalPins": [{"type": "N", "from": 0, "to": 13}, {"type": "A", "from": 0, "to": 5}], "pwmPins": [{"type": "E", "E": [["3", "3"], ["5", "5"], ["6", "6"], ["9", "9"], ["10", "10"], ["11", "11"]]}], "serial": [["serial", "Serial"]], "serialPins": {"Serial": [["RX", "0"], ["TX", "1"]]}, "serialSpeed": [["300", "300"], ["600", "600"], ["1200", "1200"], ["2400", "2400"], ["4800", "4800"], ["9600", "9600"], ["14400", "14400"], ["19200", "19200"], ["28800", "28800"], ["31250", "31250"], ["38400", "38400"], ["57600", "57600"], ["115200", "115200"]], "spi": [["SPI", "SPI"]], "spiPins": {"SPI": [["MOSI", "11"], ["MISO", "12"], ["SCK", "13"]]}, "spiClockDivide": [["2 (8MHz)", "SPI_CLOCK_DIV2"], ["4 (4MHz)", "SPI_CLOCK_DIV4"], ["8 (2MHz)", "SPI_CLOCK_DIV8"], ["16 (1MHz)", "SPI_CLOCK_DIV16"], ["32 (500KHz)", "SPI_CLOCK_DIV32"], ["64 (250KHz)", "SPI_CLOCK_DIV64"], ["128 (125KHz)", "SPI_CLOCK_DIV128"]], "i2c": [["I2C", "Wire"]], "i2cPins": {"Wire": [["SDA", "A4"], ["SCL", "A5"]]}, "i2cSpeed": [["100kHz", "100000L"], ["400kHz", "400000L"]], "builtinLed": [["BUILTIN_1", "13"]], "interrupt": [["2", "2"], ["3", "3"]], "procesador": "atmega328p"}});

  AELE.Tipado.inicializar();

  let tema = crearTema();
  for (let t of ['io_builtin_led_on', 'io_builtin_led_off', 'io_switch@led', 'io_switch@led_analog', 'io_led_rgb', 'io_laser_emit', 'io_switch@buzzer', 'io_switch@buzzer_analog', 'servo', 'io_switch@servo', 'io_switch@motordc', 'io_switch@motordc_analog', 'h_bridge', 'h_bridge_setup', 'h_bridge_setup@pid', 'led_matrix_write', 'led_matrix_draw', 'led_matrix_set', 'led_matrix_clear', 'led_matrix_setup', 'lcd', 'lcd_clear', 'lcd_setup', 'lcd_shield', 'lcd_shield_clear', 'io_switch@rele']) {
    let div = document.getElementById(`block_${t}`);
    if (div) {
      AELE.BKY.entornoParaUnBloque(div, t, {theme: tema});
    }
  }

});

function crearTema() {
  let info = {
    colores: {"pins": ["#bf6060"], "pins_out": ["#ad5a5a"], "pins_in": ["#cc7373"], "actuadores": ["#bf9760"], "setup_actuadores": ["#a18358"], "lcd": ["#bf9760"], "setup_lcd": ["#a18358"], "motores": ["#bf9760"], "setup_motores": ["#a18358"], "control": ["#bfbf60"], "eventos": ["#9c9c50"], "eventos_control": ["#9c9c50"], "sensores": ["#8fbf60"], "eventos_sensores": ["#6e914c"], "setup_sensores": ["#5f744c"], "debug": ["#666", "#000"], "comm": ["#60bf9f"], "eventos_comm": ["#4e947d"], "setup_comm": ["#447565"], "operaciones": ["#609fbf"], "valores": ["#6070bf"], "def_valores": ["#57629b"], "main": ["#8800aa"], "arduino": ["290"], "procedimientos": ["#cf8948"], "call_procedimientos": ["#cf8948"], "def_procedimientos": ["#a06b3a"], "funciones": ["#8F51E1"], "call_funciones": ["#8F51E1"], "def_funciones": ["#7e4cbf"], "variables": ["#bf608f"], "set_variables": ["#a7547d"], "def_variables": ["#7c3d5d"], "placeholder": ["#000"]}
  };
  let bloques = {};
  let categorias = {};
  for (let j in info.colores) {
    let colores = info.colores[j];
    bloques[j] = {'colourPrimary':colores[0]};
    categorias[j] = {'colour':colores[0]};
    if (colores.length > 1) {
      bloques[j].colourTertiary = colores[1];
    }
  }
  return AELE.BKY.Bridge.nuevoTema('doc', bloques, categorias);
};
