-- Qrevo 2 Pro y Qrevo S Pro, contrastados el 28-nov-2026 con las páginas oficiales de Roborock España:
-- https://es.roborock.com/pages/roborock-qrevo-2-pro
-- https://es.roborock.com/pages/roborock-qrevo-s-pro
-- El S Pro eleva las mopas 10 mm y sube la succión en alfombra: apto para alfombras.
-- El 2 Pro lleva doble antienredos y Roborock lo presenta para hogares con pelo de mascota: apto para pelo.
-- Los dos esquivan obstáculos con Reactive Tech y luz estructurada.

update public.products set
  navigation = 'Evitación de obstáculos Reactive Tech, con luz estructurada',
  mop_type = 'Dos mopas giratorias que se elevan 10 mm al detectar una alfombra',
  pet_hair = true,
  carpets = true,
  for_whom = 'Para una casa de suelo duro, también con pelo de mascota, en la que quieres que la base vacíe, lave las mopas a 75 °C y las seque. En alfombra levanta las mopas 10 mm. El cuerpo mide 97 mm.',
  not_for_whom = 'No encaja si la estación no cabe o si el hueco bajo los muebles es menor de 97 mm. Si tienes muchas alfombras, el Qrevo 2 Pro deja las mopas en la base antes de pasar por ellas. Para pasar más bajo, el Qrevo EdgeT mide 80 mm.',
  summary = 'Qrevo S Pro con 18.500 Pa y base que vacía, lava a 75 °C y seca a 45 °C.'
where slug = 'roborock-qrevo-s-pro';

update public.products set
  navigation = 'Evitación de obstáculos Reactive Tech, con luz estructurada',
  mop_type = 'Dos mopas giratorias, con mopa extensible para los bordes (FlexiArm). En alfombra deja las mopas en la base o las eleva 15 mm',
  pet_hair = true,
  carpets = true,
  for_whom = 'Para una casa con alfombras: antes de aspirarlas deja las mopas en la base para no mojarlas, y su mopa extensible friega pegada a los rodapiés. Anuncia 25.000 Pa y la base vacía, lava y seca. El cuerpo mide 97 mm.',
  not_for_whom = 'No encaja bajo muebles de menos de 97 mm. Si casi no tienes alfombras, su mayor ventaja se nota poco y el Qrevo S Pro también lava y seca las mopas. Para pasar más bajo, mira el Qrevo EdgeT, de 80 mm.',
  summary = 'Qrevo 2 Pro con 25.000 Pa: deja las mopas en la base antes de las alfombras y friega los bordes con una mopa extensible.'
where slug = 'roborock-qrevo-2-pro';
