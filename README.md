# AELE-Mod — Mejoras y nuevos bloques para Arduino en la Escuela (v1.3.0)

> **Propósito del proyecto:** Este repositorio reúne mejoras y nuevos bloques sugeridos para ampliar las funcionalidades de **[Arduino en la Escuela (AelE)](https://aele.dc.uba.ar/docs/es/html/home/init.html)**, basados en la experiencia como facilitador y el trabajo en el terreno (talleres, aulas y kits escolares de Arduino).
>
> Al día de la fecha, este parche está diseñado y probado para aplicarse sobre **Arduino en la Escuela versión 1.3.0**.

---

## ¿Qué cambia y qué agrega? (Explicación no técnica)

En el trabajo cotidiano en el aula o en talleres, muchos kits educativos traen sensores y módulos muy comunes que obligaban a usar bloques genéricos de pines (más propensos a errores de conexión o confusión en los chicos) o a repetir varios bloques para una misma tarea. Este parche incorpora las siguientes mejoras pensadas para facilitar la enseñanza:

### 1. Un solo bloque para controlar LEDs RGB
- **Antes:** para encender un LED RGB había que colocar **3 bloques distintos** (uno por cada color), activar en cada uno la entrada manual/gradual y elegir el rango de 0 a 255.
- **Ahora:** hay un único bloque **"Encender LED RGB"** (pensado para módulos de **cátodo común**) que ya viene listo con los pines **9 (Rojo)**, **10 (Verde)** y **11 (Azul)** por defecto y sus tres valores graduales de **0 a 255** en un mismo lugar.

### 2. Nuevos bloques para sensores y módulos habituales en kits escolares
Cada bloque incluye un texto claro (sin signos de pregunta innecesarios en las condiciones) y una descripción de ayuda al apoyar el cursor con sugerencias prácticas de conexión:
- **Campo magnético (efecto Hall):**
  - *Detección sí/no* (`hay campo magnético en...`): compatible con sensores digitales como **KY-024 (salida DO)** y **KY-003**.
  - *Medición gradual 0–1023* (`nivel magnético en...`): compatible con **KY-024 (salida AO)** y **KY-035**.
- **Potenciómetro:**
  - *Medición gradual 0–1023* (`valor del potenciómetro en...`): permite leer la posición de la perilla sin confundirla con otros sensores genéricos, con sugerencia para escalar el valor usando `mapear`.
- **Detector de fuego / llama (KY-026):**
  - *Detección sí/no* (`hay fuego en...`) y *medición gradual 0–1023* (`nivel de fuego en...`), identificados con un **ícono propio de llama**.
- **Emisor láser (KY-008):**
  - Bloque simple para **encender o apagar** el módulo láser en un pin digital, con recordatorio de seguridad ocular en la ayuda.

### 3. Shield LCD Keypad 16×2 listo para usar
- **Antes:** los bloques del Shield LCD Keypad estaban incompletos en la paleta y presentaban problemas al generar el código o al detectar cuando no se presionaba ningún botón.
- **Ahora:** quedan habilitados y funcionando los bloques para **escribir texto**, **limpiar la pantalla** (configurada en **16×2** con sus pines fijos `RS=8, EN=9, D4-D7=4-7` sin bloque de configuración previo) y **leer los botones integrados** (*Arriba, Abajo, Izquierda, Derecha, Select* y la nueva opción ***Ninguno***).

### 4. Corrección en el buscador de bloques
- Se corrigió un detalle por el cual el bloque **"nivel de ruido en"** (medición analógica del sensor de sonido) no aparecía al escribir `"ruido"`, `"sonido"` o `"nivel"` en la barra de búsqueda.

### 5. Ayuda incorporada actualizada en español e inglés
- Todos los bloques nuevos y corregidos aparecen en el **manual HTML incorporado** de la aplicación (tanto en español como en inglés) y funcionan con la opción **clic derecho → Ayuda** directamente sobre cada bloque.

---

## Cómo aplicar este parche sobre Arduino en la Escuela v1.3.0

Este repositorio **no incluye** la aplicación completa ni el compilador de Arduino; funciona como un parche liviano que se copia encima de una instalación oficial de **AelE 1.3.0**.

### Paso 1: Obtener la aplicación oficial
1. Descargá **Arduino en la Escuela v1.3.0** desde el sitio oficial:
   - Documentación e inicio: https://aele.dc.uba.ar/docs/es/html/home/init.html
2. Descomprimí o ubicá la carpeta de tu instalación de `AelE-1.3.0` (la carpeta que contiene `AELE.py` o `AELE.exe` y una subcarpeta llamada `src`).
3. *(Recomendado)* Hacé una copia de respaldo de tu carpeta `src` original antes de aplicar el parche.

### Paso 2: Descargar `AELE-Mod`
- Podés descargar el ZIP desde GitHub (**Code → Download ZIP** y descomprimirlo) o clonar el repositorio:
  ```bash
  git clone https://github.com/CocoCocoAlx/AELE-Mod.git
  ```

### Paso 3: Copiar el parche encima de AelE 1.3.0

#### En Linux
Desde una terminal, reemplazando las rutas según donde tengas cada carpeta:
```bash
cp -r /ruta/a/AELE-Mod/src/* /ruta/a/AelE-1.3.0/src/
```

#### En Windows
1. Abrí la carpeta descargada de `AELE-Mod` y entrá hasta ver la carpeta `src`.
2. Copiá la carpeta `src` de `AELE-Mod` y pegala dentro de la carpeta raíz de `AelE-1.3.0` (donde está `AELE.exe` / `AELE.py`).
3. Cuando Windows pregunte si querés combinar carpetas y reemplazar los archivos existentes, aceptá (**Reemplazar los archivos en el destino**).

### Paso 4: Ejecutar AelE
Iniciá **Arduino en la Escuela** como lo hacés habitualmente (`python AELE.py` o `AELE.exe`). Si el navegador ya estaba abierto, recargá la página con `Ctrl + F5` para que tome los nuevos archivos.

---

## Contenido del parche (15 archivos)

- **Nuevos:** `src/blockly/media/FLAME.svg`, `src/cliente_web/fix_search.js`, `src/cliente_web/led_rgb.js`, `src/cliente_web/sensores_extra.js`, `src/cliente_web/lcd_shield.js`.
- **Modificados:** `src/cliente_web/main.js`, `src/servidor/toolbox.json` y las páginas/inyectores de ayuda en `src/wiki/{es,en}/html/manual/blocks/`.

---

## Licencia y condiciones de uso

- Este trabajo derivado se distribuye bajo **Apache License, Version 2.0** (ver [LICENSE](LICENSE) y [NOTICE](NOTICE)), manteniendo los avisos de derechos de autor originales de **Arduino en la Escuela (epli, DC-UBA)**, **Ardublockly** y **Google Blockly**.
- Es un proyecto comunitario **no oficial**.
- En concordancia con la distribución original de Arduino en la Escuela, su uso está destinado **únicamente a propósitos educativos (no comercial)**.
