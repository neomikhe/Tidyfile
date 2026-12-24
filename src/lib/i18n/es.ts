export const es = {
  "nav.label": "Secciones",
  "nav.rules": "Reglas",
  "nav.activity": "Actividad",
  "nav.settings": "Ajustes",

  "watching.off": "Vigilancia apagada",
  "watching.one": "Vigilando {folder}",
  "watching.many": { one: "Vigilando {count} carpeta", other: "Vigilando {count} carpetas" },

  "load.savesBlocked":
    "Tidyfile no sobrescribirá ese archivo mientras no pueda leerlo. Revísalo y vuelve a abrir Tidyfile.",

  "rules.title": "Reglas",
  "rules.new": "+ Nueva regla",
  "rules.tidy": "Ordenar ahora",
  "rules.tidyNoFolders": "Añade primero una carpeta en Ajustes",
  "rules.tidyNoRules": "Activa al menos una regla",
  "rules.tidyNoPreview": "Primero tiene que calcularse la vista previa",
  "rules.tidyWorking": "Trabajando…",
  "rules.group": "Tus reglas",
  "rules.edit": "Editar",
  "rules.editLabel": "Editar la regla {name}",
  "rules.incomplete": "Falta completar",
  "rules.enableLabel": "Activar la regla {name}",
  "rules.empty": "Aún no tienes reglas. Se guardan solo en este equipo.",
  "rules.createFirst": "Crear tu primera regla",
  "rules.deactivated":
    "Hemos desactivado «{name}» hasta que revises la vista previa. Actívala cuando estés conforme.",

  "preview.title": {
    one: "Vista previa · {count} archivo cambiaría",
    other: "Vista previa · {count} archivos cambiarían",
  },
  "preview.titleEmpty": "Vista previa",
  "preview.noFolders": "Elige una carpeta en Ajustes para ver qué cambiaría.",
  "preview.goSettings": "Ir a Ajustes",
  "preview.noMatches": "Ningún archivo de tus carpetas cumple una regla activa.",
  "preview.notYet": "Todavía no se ha calculado la vista previa.",
  "preview.checkAgain": "Comprobar de nuevo",
  "preview.untouched": "Aún no se ha tocado nada. Todo se puede deshacer en Actividad.",

  "kind.move": "Mover",
  "kind.copy": "Copiar",
  "kind.trash": "Papelera",

  "run.changed":
    "La carpeta cambió desde esta vista previa. No se ha tocado nada: revisa la lista actualizada y vuelve a pulsar «Ordenar ahora».",
  "run.nothing": "No había nada que ordenar.",
  "run.tidied": { one: "{count} archivo ordenado.", other: "{count} archivos ordenados." },
  "run.skipped": {
    one: "{count} se dejó donde estaba porque ya había algo con ese nombre; decide qué hacer en Actividad.",
    other:
      "{count} se dejaron donde estaban porque ya había algo con ese nombre; decide qué hacer en Actividad.",
  },
  "run.failed": {
    one: "{count} no se pudo hacer; Actividad tiene los detalles.",
    other: "{count} no se pudieron hacer; Actividad tiene los detalles.",
  },
  "run.notRecycled": {
    one: "{count} no se tocó: habría quedado borrado para siempre, porque su unidad no tiene Papelera o el archivo no cabe en ella.",
    other:
      "{count} no se tocaron: habrían quedado borrados para siempre, porque su unidad no tiene Papelera o los archivos no caben en ella.",
  },

  "join.and": " y ",
  "join.or": " o ",
  "phrase.extension": "es {list}",
  "phrase.nameContains": "nombre contiene «{text}»",
  "phrase.nameMatchesGlob": "nombre coincide con «{pattern}»",
  "phrase.nameMatchesRegex": "nombre coincide con la expresión «{pattern}»",
  "phrase.largerThan": "pesa más de {size}",
  "phrase.smallerThan": "pesa menos de {size}",
  "phrase.olderThan": { one: "tiene más de {count} día", other: "tiene más de {count} días" },
  "phrase.newerThan": { one: "tiene menos de {count} día", other: "tiene menos de {count} días" },
  "phrase.inSubfolder": "está en la subcarpeta «{name}»",
  "phrase.copyTo": "copia en {path}",
  "phrase.renameTo": "renombrar a «{template}»",
  "phrase.renamedAs": "{path} como «{template}»",
  "phrase.trash": "Papelera",
  "phrase.noFolder": "(sin carpeta)",

  "editor.newTitle": "Nueva regla",
  "editor.editTitle": "Editar regla",
  "editor.name": "Nombre",
  "editor.matchPrefix": "Si se cumplen",
  "editor.matchSuffix": "estas condiciones:",
  "editor.all": "todas",
  "editor.any": "alguna",
  "editor.then": "Entonces:",
  "editor.days": "días",
  "editor.conditionType": "Tipo de condición",
  "editor.actionType": "Tipo de acción",
  "editor.sizeUnit": "Unidad",
  "editor.combinator": "Cuántas condiciones deben cumplirse",
  "editor.addCondition": "Añadir condición",
  "editor.removeCondition": "Quitar condición",
  "editor.addAction": "Añadir acción",
  "editor.removeAction": "Quitar acción",
  "editor.noFolder": "Ninguna carpeta elegida",
  "editor.choose": "Elegir…",
  "editor.subfolder": "Subcarpeta",
  "editor.subfolderPlaceholder": "Opcional, por ejemplo Facturas/{year}",
  "editor.rename": "Renombrar",
  "editor.renameKeep": "Dejar el nombre como está",
  "editor.template": "Nuevo nombre",
  "editor.insert": "Insertar:",
  "editor.trashNote": "Va a la Papelera; se puede recuperar desde Actividad.",
  "editor.trashNoteMac": "Va a la Papelera; para recuperarlo usa «Devolver» en la Papelera de Finder.",
  "editor.patternInvalid": "Este patrón no es válido.",
  "editor.incompleteHint": "Completa la regla para poder guardarla.",
  "editor.savesBlocked": "No se puede guardar mientras el archivo de reglas no se pueda leer.",
  "editor.delete": "Eliminar regla",
  "editor.deleteConfirm": "¿Eliminar la regla «{name}»?",
  "editor.deleteYes": "Eliminar",
  "editor.deleteNo": "No",
  "editor.cancel": "Cancelar",
  "editor.save": "Guardar",
  "editor.placeholderExtension": "pdf, jpg",
  "editor.placeholderContains": "factura",
  "editor.placeholderGlob": "Captura*.png",
  "editor.placeholderRegex": "^IMG_\\d+",
  "editor.placeholderSubfolder": "Facturas",

  "condition.extension": "La extensión es",
  "condition.nameContains": "El nombre contiene",
  "condition.nameMatchesGlob": "El nombre coincide con el patrón",
  "condition.nameMatchesRegex": "El nombre coincide con la expresión",
  "condition.largerThan": "Es mayor que",
  "condition.smallerThan": "Es menor que",
  "condition.olderThan": "Tiene más de",
  "condition.newerThan": "Tiene menos de",
  "condition.inSubfolder": "Está en la subcarpeta",

  "action.moveTo": "Mover a",
  "action.copyTo": "Copiar a",
  "action.renameTo": "Renombrar",
  "action.trash": "Enviar a la Papelera",

  "chip.name": "nombre",
  "chip.ext": "extensión",
  "chip.date": "fecha",
  "chip.year": "año",
  "chip.month": "mes",
  "chip.day": "día",
  "chip.counter": "contador",

  "example.label": "Ejemplo:",
  "example.move": "iría a",
  "example.copy": "se copiaría en",
  "example.trash": "iría a la Papelera",
  "example.none": "Ahora mismo ningún archivo de tus carpetas cumple esta regla.",
  "example.taken": "Los archivos que cumplen esta regla se los lleva antes la regla «{name}».",
  "example.systemDestination": "No se pueden enviar archivos a una carpeta del sistema. Elige otro destino.",
  "example.failed": "No se puede calcular un ejemplo con este borrador. Revisa los patrones y el nombre nuevo.",

  "activity.title": "Actividad",
  "activity.subtitle": "Cada lote se puede deshacer",
  "activity.empty": "Aún no se ha ordenado nada.",
  "activity.today": "Hoy",
  "activity.yesterday": "Ayer",
  "activity.show": "Ver archivos",
  "activity.hide": "Ocultar archivos",
  "activity.undoAll": "Deshacer todo",
  "activity.undo": "Deshacer",
  "activity.keepBoth": "Conservar los dos",
  "activity.leave": "Dejarlos así",

  "count.tidied": { one: "{count} archivo ordenado", other: "{count} archivos ordenados" },
  "count.undone": { one: "{count} deshecho", other: "{count} deshechos" },
  "count.failed": { one: "{count} falló", other: "{count} fallaron" },
  "count.skipped": { one: "{count} omitido", other: "{count} omitidos" },

  "origin.manual": "Ordenar ahora",
  "origin.watch": "Vigilancia de {folder}",
  "origin.watchUnknown": "Vigilancia",

  "state.done": "Hecho",
  "state.undone": "Deshecho",
  "state.failed": "Falló",
  "state.skipped": "Omitido",
  "state.planned": "Pendiente",
  "reason.noRecycleBin": "Sin Papelera",
  "reason.noRecycleBinHint":
    "Esta unidad no tiene Papelera (red, extraíble o desactivada) o no se pudo comprobar. Tidyfile no manda nada a una Papelera que no puede guardarlo, así que no lo ha tocado.",
  "reason.tooBigForRecycleBin": "No cabe en la Papelera",
  "reason.tooBigForRecycleBinHint":
    "Es más grande que la Papelera de su unidad y Windows lo borraría para siempre, así que Tidyfile no lo ha tocado.",
  "destination.refused": {
    one: "Los archivos de la regla «{rules}» se quedan donde estaban: su destino es una carpeta del sistema. Elige otro destino o desactívala.",
    other:
      "Los archivos de {count} reglas ({rules}) se quedan donde estaban: su destino es una carpeta del sistema. Elige otro destino o desactívalas.",
  },
  "loop.stopped": {
    one: "Tidyfile ha dejado de mover {files}: tus reglas lo movían una y otra vez sin parar. Revisa las reglas de las carpetas vigiladas.",
    other:
      "Tidyfile ha dejado de mover {count} archivos ({files}): tus reglas los movían una y otra vez sin parar. Revisa las reglas de las carpetas vigiladas.",
  },

  "notice.manualRestore": {
    one: "{count} archivo no se pudo devolver de la Papelera automáticamente: este sistema no lo permite. Abre la Papelera y usa «Devolver».",
    other:
      "{count} archivos no se pudieron devolver de la Papelera automáticamente: este sistema no lo permite. Abre la Papelera y usa «Devolver».",
  },
  "notice.notInTrash": {
    one: "{count} archivo ya no estaba en la Papelera, así que no se pudo devolver. Si aún lo ves allí, restáuralo tú desde la Papelera.",
    other:
      "{count} archivos ya no estaban en la Papelera, así que no se pudieron devolver. Si aún los ves allí, restáuralos tú desde la Papelera.",
  },
  "notice.alreadyGone": {
    one: "{count} archivo ya se había movido o borrado desde entonces, así que no había nada que devolver.",
    other:
      "{count} archivos ya se habían movido o borrado desde entonces, así que no había nada que devolver.",
  },
  "notice.couldNotPutBack": {
    one: "{count} archivo no se pudo devolver. No se ha sobrescrito nada: cierra el programa que lo esté usando, o aparta el archivo que ahora tiene ese nombre, y vuelve a deshacer.",
    other:
      "{count} archivos no se pudieron devolver. No se ha sobrescrito nada: cierra el programa que los esté usando, o aparta los archivos que ahora tienen esos nombres, y vuelve a deshacer.",
  },
  "notice.notRecycled": {
    one: "{count} archivo no se pudo deshacer: habría quedado borrado para siempre, porque su unidad no tiene Papelera o no cabe en ella. Sigue donde estaba; bórralo tú si ya no lo quieres.",
    other:
      "{count} archivos no se pudieron deshacer: habrían quedado borrados para siempre, porque su unidad no tiene Papelera o no caben en ella. Siguen donde estaban; bórralos tú si ya no los quieres.",
  },
  "notice.unfinished": {
    one: "{count} operación no llegó a terminar.",
    other: "{count} operaciones no llegaron a terminar.",
  },
  "notice.unfinishedBody":
    "Una ejecución anterior se interrumpió antes de confirmarlas, así que pueden haberse aplicado o no. Revisa estos archivos antes de descartar el aviso.",
  "notice.dismiss": "Descartar",

  "settings.title": "Ajustes",
  "settings.folders": "Carpetas",
  "settings.noFolders": "Aún no has elegido ninguna carpeta.",
  "settings.watch": "Vigilar",
  "settings.watchLabel": "Vigilar {folder}",
  "settings.remove": "Quitar",
  "settings.removeLabel": "Quitar {folder}",
  "settings.add": "+ Añadir carpeta",
  "settings.unavailable": "No disponible ahora",
  "settings.forbidden": "No se puede usar",
  "settings.forbiddenNote":
    "No se pueden usar carpetas del sistema, raíces de disco ni tu carpeta personal entera.",
  "settings.refusedRest":
    "no se ha añadido. Tidyfile nunca trabaja en carpetas del sistema, raíces de disco ni en una carpeta que contenga tu carpeta personal entera. Elige una carpeta más concreta, como Descargas.",
  "settings.watchNote":
    "Una carpeta vigilada se ordena sola con tus reglas activas cuando llegan archivos. Todo queda en Actividad y se puede deshacer.",
  "settings.collision": "Si ya existe un archivo con ese nombre",
  "settings.collisionLabel": "Qué hacer",
  "settings.collisionNote":
    "El archivo que ya estaba en el destino nunca se reemplaza. «Preguntarme» deja esos archivos quietos y los reúne en Actividad para que decidas una sola vez.",
  "collision.suffix": "Conservar los dos, añadiendo un número",
  "collision.skip": "Dejar el archivo donde está",
  "collision.ask": "Preguntarme",
  "settings.language": "Idioma",
  "settings.languageLabel": "Idioma de la aplicación",
  "language.auto": "Automático (idioma del sistema)",
  "language.es": "Español",
  "language.en": "English",

  "folder.downloads": "Descargas",
  "folder.documents": "Documentos",
  "folder.pictures": "Imágenes",
  "folder.music": "Música",
  "folder.videos": "Vídeos",
  "folder.desktop": "Escritorio",

  "error.forbiddenFolder":
    "Una de tus carpetas no se puede usar: es una carpeta del sistema, una raíz de disco o contiene tu carpeta personal. Quítala en Ajustes.",
  "error.notAFolder": "Una de las rutas elegidas no es una carpeta.",
  "error.folderNotFound": "No se encuentra una de tus carpetas.",
  "error.invalidRule": "La regla «{rule}» tiene un error y no se puede evaluar.",
  "error.invalidRuleUnnamed": "Una regla tiene un error y no se puede evaluar.",
  "error.systemDestination":
    "La regla «{rule}» envía archivos a una carpeta del sistema, así que no se ordena nada. Elige otro destino en esa regla o desactívala.",
  "error.systemDestinationUnnamed": "Una regla envía archivos a una carpeta del sistema. Elige otro destino.",
  "error.invalidPattern": "Este patrón no es válido.",
  "error.historyUnavailable": "No se pudo leer ni escribir el historial.",
  "error.executionFailed": "La operación no se pudo completar. No se ha perdido nada; revisa Actividad.",
  "error.rulesUnreachable": "No se pudo leer ni escribir el archivo de reglas o de ajustes.",
  "error.rulesMalformed": "El archivo de reglas no es válido; se ha guardado una copia con la extensión .broken.",
  "error.watchFailed": "No se pudo vigilar la carpeta.",
  "error.planChanged": "La carpeta cambió desde la vista previa.",
  "error.unavailable": "Tidyfile está ocupado. Inténtalo de nuevo en un momento.",
  "error.generic": "Algo ha fallado. Inténtalo de nuevo.",
};

export type Messages = typeof es;
