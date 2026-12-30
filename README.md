# VPTKids

[Abre la aplicación](https://ajaimestv.github.io/VPTKids/) y pulsa Menú → Instalar aplicación. El registro y los torneos se guardan en este navegador. Exporta una copia desde el menú antes de cambiar de dispositivo.

## Crear un torneo

Pulsa + junto a Jugadores o entra en Menú → Jugadores guardados para añadir o modificar jugadores. Usa nombre y dos apellidos. La vista del torneo acorta los nombres según las coincidencias entre los participantes.

En Crear nuevo torneo, elige formato, pistas disponibles y participantes registrados. El límite es de 20 personas. Marca los números de las pistas que vas a usar, del 1 al 7. Si seleccionas más pistas de las que pueden ocuparse simultáneamente, se rotan entre rondas. Todas las rondas ocupan las pistas posibles y solo la última puede quedar incompleta. Antes de empezar puedes consultar el número de rondas, partidos y descansos. Los partidos se juegan a siete puntos con punto de oro en el 6–6.

### Por equipos

De 8 a 20 jugadores, siempre en número par. Cada equipo suma los tantos de sus parejas. El desempate se decide por victorias, diferencia y, si hace falta, moneda. Si cierras antes de tiempo, se compensan los partidos de descanso respecto al jugador con más partidos de cada equipo mediante la media individual. Cada partido compensado cuenta como victoria si el jugador ha ganado tantos partidos como ha perdido o más, y como derrota en otro caso. Sin partidos previos se aplican cero puntos y una victoria. El ajuste no afecta al equipo.

### Americano

De 4 a 20 jugadores. Clasificación única por diferencia de puntos, victorias y puntos ganados. Los empates restantes se sortean al cerrar y quedan guardados. Solo cuentan los partidos reales.

Todos juegan y descansan el mismo número de veces al completar el calendario. Todos forman pareja con todos. Con 6, 10, 14 o 18 jugadores cada uno repite con un compañero. Con 7, 11, 15 o 19 repite con dos distintos. En los demás casos no se repiten parejas y cada rival se cruza exactamente dos veces.

Cada combinación de jugadores y pistas usa el menor número de rondas posible. Con 4, 8, 12, 16 o 20 jugadores y todas las pistas posibles no descansa nadie. Con 5, 9, 13 o 17 descansa cada uno una vez. En los demás casos los descansos se separan todo lo posible. Cuando se repiten parejas, casi todos los rivales se cruzan dos o tres veces.

## Partidos

Los dos formatos muestran todas las rondas desde el principio. Desplázate por la lista o pulsa «Ir a la primera pendiente». Toca un marcador para anotar o corregir un resultado en cualquier orden. Si ya tiene un resultado, puedes borrarlo desde el marcador. Al completar todos los partidos aparece el equipo ganador con sus dos mejores jugadores o el podio del americano. «Cerrar torneo» guarda el resultado y muestra la clasificación final. «Repetir torneo» abre la creación con los mismos jugadores, pistas y formato. El actual se cierra al crear el nuevo y, si cancelas, sigue en curso. Por equipos puedes conservarlos o volver a sortearlos. Si eliges «Editar resultados», pulsa «Terminar torneo» al final de la lista para revisar el resultado de nuevo. La opción de añadir rondas está deshabilitada. Para cerrar antes de tiempo debe haber al menos una ronda completa y ninguna a medias. Las rondas sin empezar se excluyen del resultado final.

## Sorteo

Menú → Sorteo elige a una persona entre las seleccionadas durante la creación o entre los participantes del torneo abierto. Todos tienen la misma probabilidad. El sorteo se puede repetir y no modifica los resultados.

## Historial

Menú → Crear nuevo torneo conserva el anterior, incluso si hay una ronda a medias. En Historial puedes retomar torneos o consultar su clasificación final. La cruz permite borrar una copa sin eliminar jugadores. Los torneos antiguos conservan su calendario.

En Partidos, «Terminar torneo» sustituye a «Volver a sortear» al registrar el primer marcador. Solo se habilita cuando se han completado todas las rondas iniciadas. Si se borran todos los resultados, vuelve «Volver a sortear». La ventana de resultados muestra los partidos, las victorias, derrotas y empates, los puntos ganados y perdidos y la diferencia de puntos de cada participante destacado y del equipo ganador. El cierre es definitivo. Menú → Lanzar moneda funciona de forma independiente.

El encabezado conserva el escudo del [Stadium Venecia](https://www.stadiumvenecia.com/).

Al importar una copia, si un torneo ya existe se conserva la versión más avanzada: la cerrada frente a la que está en curso y, si no, la que tiene más resultados. Si están iguales se mantiene la local. Para copias antiguas sin identificador se comparan la fecha, el título, los participantes y la distribución inicial.

## Datos y publicación

Cada guardado se escribe por duplicado. Si los datos principales no se pueden leer, la aplicación arranca con la copia interna y avisa. Si las dos fallan, conserva todo lo legible y permite descargar el archivo dañado. Los cambios hechos en otra pestaña se incorporan al momento.

La aplicación se abre siempre desde la copia guardada en el dispositivo, aunque no haya cobertura, y se actualiza por detrás. En cada publicación hay que cambiar `version` en `sw.js`.
