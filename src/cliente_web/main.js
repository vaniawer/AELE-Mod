
const Main = {};

// Inicializa todo lo necesario antes de que se termine de cargar la página
Main.preCarga = function() {
  Main.install = document.location.pathname.includes('/install/');
  if (Main.install) { return; }
  // Esto se debe hacer antes de cargar la página ya que hay que incrustar los archivos en el documento
  Main.agregarFuentesAELE();
  Main.agregarFuentesBlockly(); // según si se usa la versión comprimida o sin comprimir
  Main.agregarSubmodulos();
  Main.agregarScriptFuente('fix_search.js');
  Main.agregarScriptFuente('led_rgb.js');
  Main.agregarScriptFuente('sensores_extra.js');
  Main.agregarScriptFuente('lcd_shield.js');
  Main.agregarScriptFuente('/extra.js');
};

// Importa todos los archivos necesarios de Blockly
Main.agregarFuentesBlockly = function() {
  //if (META.version_comprimida) {
    Main.agregarScriptFuente('../blockly/blockly_compressed.js');      // Blockly comprimido
    Main.agregarScriptFuente('../blockly/blocks_compressed.js');       // Bloques comprimidos
    Main.agregarScriptFuente('../blockly/arduino_compressed.js');      // Generador comprimido
  /*} else {
    Main.agregarScriptFuente('../blockly/blockly_uncompressed.js');    // Blockly sin comprimir
    // Bloques sin comprimir
    const archivosBloques = ["logic","loops","math","text","lists","variables","procedures","aele"];
    for (archivo of archivosBloques) {
      Main.agregarScriptFuente(`../blockly/blocks/${archivo}.js`);
    }
    // Generador sin comprimir
    Main.agregarScriptFuente('../blockly/generators/arduino.js');
    Main.agregarScriptFuente('../blockly/generators/arduino/aele.js');
  }*/
  // Archivos de idioma (por defecto, cargo en inglés)
  Main.agregarScriptFuente('../blockly/msg/js/en.js');
  Main.agregarScriptFuente('msg/en.js');
};

Main.agregarFuentesAELE = function() {
  Main.agregarScriptFuente('logger.js');
  Main.agregarScriptFuente('AELE.js');
  if (!META.version_comprimida) {
    for (let archivo of [
      // ATENCIÓN: NO BORRAR ESTE COMENTARIO (lo necesito para buildear)
      'utils.js',
      'accesibilidad.js',
      'archivo.js',
      'servidor.js',
      'servidor/http.js',
      'servidor/put.js',
      'servidor/get.js',
      'servidor/post.js',
      'settings.js',
      'ui.js',
      'ui/modal.js',
      'ui/tabs.js',
      'ui/ide.js',
      'ui/toolbox.js',
      'locale.js',
      'descubrimientos.js',
      'control.js',
      'arduino.js',
      'arduino/placas.js',
      'arduino/ide.js',
      'arduino/generador.js',
      'arduino/setup.js',
      'arduino/setup/bloques.js',
      'arduino/setup/auxiliares.js',
      'arduino/bibliotecas.js',
      'arduino/dependencias.js',
      'blockly.js',
      'blockly/toolbox.js',
      'blockly/bloques.js',
      'blockly/filtro.js',
      'blockly/render.js',
      'blockly/workspace.js',
      'blockly/extensiones.js',
      'blockly/verificaciones.js',
      'blockly/tooltips.js',
      'blockly/helpurl.js',
      'blockly/bridge.js',
      'blockly/debug.js',
      'tipado.js',
      'bloques.js'
      // ATENCIÓN: NO BORRAR ESTE COMENTARIO (lo necesito para buildear)
    ]) {
      Main.agregarScriptFuente(archivo);
    }
  }
};

Main.agregarSubmodulos = function() {
    if (!META.version_comprimida) {
      for (let archivo of [
        // ATENCIÓN: NO BORRAR ESTE COMENTARIO (lo necesito para buildear)
        'tipado/tipos.js',
        'tipado/inferencia.js',
        'tipado/errores.js'
        // ATENCIÓN: NO BORRAR ESTE COMENTARIO (lo necesito para buildear)
      ]) {
        Main.agregarScriptFuente(archivo);
      }
    }
};

// Agrega un script al documento
Main.agregarScriptFuente = function(ruta) {
  document.write(`<script src="${ruta}"></script>\n`);
};

// Agrega un script al documento
Main.agregarScriptFuenteDinamico = function(ruta, idScript, callback) {
  let nuevoElemento = document.createElement('script');
  nuevoElemento.setAttribute('id',idScript);
  nuevoElemento.src = ruta;
  nuevoElemento.onload = nuevoElemento.onreadystatechange = function() {
    if (!this.readyState || this.readyState == 'complete') {
      callback();
    }
  };
  document.getElementsByTagName('head')[0].appendChild(nuevoElemento);
};

// Inicializa todo lo necesario una vez que se termina de cargar la página
Main.inicializar = function() {
  Logger.inicializar();
  // Hackish way to check if not running locally
  AELE.modo = Main.install ? AELE.MODO_INSTALL : AELE.MODO_NORMAL;
  AELE.inicializar();
};

// Esta función se ejecuta cada vez que cambia el tamaño de la ventana del navegador
//  (y una vez cuando se inicializa la página)
Main.redimensionar = function() {
  if (AELE.UI.blocklyVisible()) {
    AELE.UI.Tabs.redimensionar();
    AELE.UI.Tabs.ancho_search_field();
  }
  AELE.UI.redimensionar();
  AELE.Settings.redimensionarModal();
  if ('resize' in AELE.exe) {
    AELE.exe.resize();
  }
};

// Falla general que se muestra en una ventana
Main.fail = function(msg) {
  AELE.UI.Modal.alerta({
    title:AELE.Locale.getLocalStr('arduinoOpErrorTitle'),
    body:msg
  });
};

// Antes de terminar de cargar la página, llamo a esta función
Main.preCarga();
// Cuando se termina de cargar la página, llamo a inicializar
window.addEventListener('load', Main.inicializar);
