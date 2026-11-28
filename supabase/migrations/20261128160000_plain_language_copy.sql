-- Lenguaje de quien compara: qué hace en casa, no la ficha técnica.
-- La cifra de pascales se queda en pa_suction.
-- Alturas: solo las que da el fabricante. 9,65 cm y 96,5 mm del S Pro, 96,6 mm del 2 Pro
-- (páginas oficiales de Roborock España, 28 nov 2026) y 7,98 cm del EdgeT (título de Amazon).
-- El resto de «97 mm» no salía en la ficha revisada: se deja vacío.
-- Pelo y alfombra de los dos Qrevo salen de sus páginas oficiales.
-- En el 2 Pro, dejar las mopas en la estación hay que activarlo en la aplicación.

alter table public.products
  alter column height_mm type numeric(4,1);

update public.products set height_mm = null
where slug in (
  'roborock-qrevo-s5v',
  'roborock-qrevo-5ae',
  'dreame-l10s-ultra-gen-2',
  'dreame-l10s-pro-gen-3',
  'xiaomi-robot-vacuum-x20-plus',
  'xiaomi-robot-vacuum-x20-max',
  'xiaomi-robot-vacuum-x20-pro'
);

update public.products set height_mm = 96.5 where slug = 'roborock-qrevo-s-pro';
update public.products set height_mm = 96.6 where slug = 'roborock-qrevo-2-pro';
update public.products set height_mm = 79.8 where slug = 'roborock-qrevo-edget';

update public.products set pet_hair = true, carpets = true where slug = 'roborock-qrevo-s-pro';
update public.products set pet_hair = true, carpets = true where slug = 'roborock-qrevo-2-pro';

update public.products set
  navigation = 'Mapa de la casa con láser, hasta cuatro mapas, y esquiva los obstáculos',
  mop_type = 'Dos mopas que giran, llegan al rodapié y se levantan 1 cm en la alfombra',
  for_whom = 'Para un piso con pelo y alfombras de pelo bajo, si estás harto de vaciar el depósito. La base tira el polvo, lava las mopas y las seca.',
  not_for_whom = 'No te sirve si no tienes sitio para una estación grande. Si el problema es el espacio, el Dreame L10s Pro Gen 3 solo se enchufa y no necesita esa torre.',
  summary = 'Tú no vacías el depósito: lo hace la base, que también lava y seca las mopas. Para pelo y alfombras de pelo bajo.'
where slug = 'roborock-qrevo-s5v';

update public.products set
  navigation = 'Esquiva lo que hay en el suelo',
  mop_type = 'Dos mopas que giran y, al ver una alfombra, se levantan 1 cm para no mojarla',
  for_whom = 'Para suelo duro y pelo de mascota, si no quieres lavar las mopas a mano. La base anuncia lavado hasta 75 °C y secado con aire hasta 45 °C. En la alfombra las levanta 1 cm para no mojarla. Mide 9,65 cm.',
  not_for_whom = 'No te sirve si la estación no cabe, ni bajo un mueble de menos de 9,65 cm. Si tienes muchas alfombras, el Qrevo 2 Pro puede dejar las mopas en la estación antes de pasar. Para colarte más abajo, el EdgeT mide 7,98 cm.',
  summary = 'La base anuncia lavado hasta 75 °C y secado con aire caliente. Para pelo, y en la alfombra las levanta para no mojarla.'
where slug = 'roborock-qrevo-s-pro';

update public.products set
  navigation = 'Hace un mapa de la casa y esquiva cables, zapatos y muebles',
  mop_type = 'Dos mopas que giran y se levantan 1 cm en la alfombra',
  for_whom = 'Si quieres olvidarte del depósito y de lavar la mopa: la estación vacía, rellena el agua, lava y seca. El fabricante no dice que valga con pelo o alfombras.',
  not_for_whom = 'Si hay mascota o alfombras, no lo elijas por esta ficha: no lo dice. Con pelo, el Qrevo S5V sí está pensado para eso.',
  summary = 'La estación vacía, rellena, lava y seca. De pelo y alfombras, el fabricante no dice nada.'
where slug = 'roborock-qv-35a';

update public.products set
  navigation = 'Esquiva lo que hay en el suelo con una luz y una cámara',
  mop_type = 'Dos mopas que giran y se levantan 1 cm. Otra llega al rodapié',
  for_whom = 'Para un piso con muebles bajos y pelo, si te cabe una estación grande. Con 7,98 cm entra donde uno de 9,65 cm no. La estación vacía, lava y seca.',
  not_for_whom = 'No te sirve si la estación no cabe: entonces el Dreame L10s Pro Gen 3 solo se enchufa. Si lo que te importa es la alfombra, de este modelo el fabricante no lo dice.',
  summary = 'El más bajito del que tenemos medida, 7,98 cm, y vale con pelo. La estación hace el resto.'
where slug = 'roborock-qrevo-edget';

update public.products set
  navigation = 'Hace el mapa con láser y esquiva lo que hay en el suelo',
  mop_type = 'Dos mopas que giran. Una llega al rodapié. En la alfombra suben 1,5 cm, o se quedan en la estación si lo activas',
  for_whom = 'Para una casa con alfombras. En la alfombra sube las mopas 1,5 cm para no mojarla. Si lo activas, las deja en la estación antes de pasar. Llega al rodapié. La base tira el polvo y anuncia lavado hasta 75 °C y secado con aire hasta 45 °C. Mide 9,66 cm.',
  not_for_whom = 'No entra bajo un mueble de menos de 9,66 cm. Si casi no tienes alfombras, el S Pro también lava y seca las mopas y te sobra lo demás. Para pasar más bajo, el EdgeT mide 7,98 cm.',
  summary = 'En la alfombra sube las mopas 1,5 cm, o las deja en la estación si lo activas. Llega al rodapié. La estación lava y seca.'
where slug = 'roborock-qrevo-2-pro';

update public.products set
  navigation = 'Esquiva lo que hay en el suelo',
  mop_type = 'Dos mopas que giran, se levantan 1 cm en la alfombra y una llega al rodapié',
  for_whom = 'Para quien quiere dejar el depósito y la mopa en manos de la estación: vacía, lava, seca y rellena el agua.',
  not_for_whom = 'Si hay pelo o alfombras, no lo elijas por esta ficha: el fabricante no lo dice. Con pelo y alfombra de pelo bajo, el S5V sí está pensado para eso.',
  summary = 'La estación vacía, lava, seca y rellena el agua. De pelo y alfombras, el fabricante no dice nada.'
where slug = 'roborock-qrevo-5ae';

update public.products set
  navigation = 'Esquiva lo que hay en el suelo',
  mop_type = 'La mopa llega al borde y se levanta poco más de 1 cm. El cepillo puede ser de goma o el TriCut',
  for_whom = 'Para un piso grande con alfombras y mascotas, si te cabe la estación. Tira el polvo, lava las mopas a 75 °C y las seca con aire caliente.',
  not_for_whom = 'La estación es grande. Si no cabe, el L10s Pro Gen 3 solo se enchufa.',
  summary = 'Para alfombras y mascotas, si la estación te cabe. Lava las mopas a 75 °C y las seca con aire caliente.'
where slug = 'dreame-l40-ultra-ae';

update public.products set
  navigation = 'Hace el mapa de la casa con láser',
  mop_type = 'Las mopas salen unos 4 cm hacia el rodapié y se levantan poco más de 1 cm',
  for_whom = 'Para quien quiere un L40 con estación. La ficha dice que las mopas se secan al aire.',
  not_for_whom = 'Si buscas secado con aire caliente, esta ficha no lo dice. Si hay mascota o alfombra, tampoco lo dice. El L40 Ultra AE sí está pensado para pelo y alfombra, y seca con aire caliente.',
  summary = 'Vacía, lava y deja secar las mopas al aire. De aire caliente, pelo y alfombras, la ficha no dice nada.'
where slug = 'dreame-l40-ultra-a';

update public.products set
  navigation = 'Hace el mapa con láser y esquiva lo que hay en el suelo',
  mop_type = 'El cepillo y la mopa llegan al borde. La mopa se levanta poco más de 1 cm en la alfombra',
  for_whom = 'Para alfombras y pelo, si te cabe una estación grande. Ella vacía el polvo, lava las mopas, las seca y rellena el agua y el detergente.',
  not_for_whom = 'La estación ocupa bastante. Si no hay hueco, el L10s Pro Gen 3 solo se enchufa. Si hay pelo, el Gen 2 también está pensado para pelo.',
  summary = 'La estación lo hace casi todo, incluido rellenar el detergente. Para alfombras y pelo, y ocupa bastante.'
where slug = 'dreame-l10s-ultra-gen-3';

update public.products set
  navigation = 'Hace el mapa con láser y puede guardar varias plantas',
  mop_type = 'La mopa se alarga hacia el rodapié',
  for_whom = 'Para una casa con mascota en la que quieres una estación que vacíe el polvo, lave las mopas y las seque.',
  not_for_whom = 'No te sirve si la estación no cabe. Entonces el L10s Pro Gen 3 solo se enchufa. El Gen 3 también está pensado para pelo.',
  summary = 'Estación que vacía, lava y seca, para una casa con mascota.'
where slug = 'dreame-l10s-ultra-gen-2';

update public.products set
  navigation = 'Hace el mapa de la casa',
  mop_type = 'Dos mopas. Una llega al rodapié y, en la alfombra, se levantan menos de 1 cm',
  for_whom = 'Para un piso pequeño o mediano en el que quieres aspirar y fregar sin plantar una torre en el recibidor. La base solo lo enchufa: el depósito y la mopa los limpias tú.',
  not_for_whom = 'No te sirve si quieres que la base vacíe, lave o seque. Si te cabe la estación y hay pelo, el L10s Ultra Gen 2 sí lo hace.',
  summary = 'No tiene torre: tú vacías el depósito y lavas la mopa. Cabe en un piso pequeño.'
where slug = 'dreame-l10s-pro-gen-3';

update public.products set
  navigation = 'Mira alrededor para hacer el mapa y puede guardar varias plantas',
  mop_type = 'Dos mopas que giran y se levantan al pasar por la alfombra',
  for_whom = 'Para estrenarte con una estación que vacía, lava y seca, y que levanta las mopas al pasar por la alfombra.',
  not_for_whom = 'Si hay mascota, no lo elijas por esta ficha: el fabricante no lo dice. El X20 Max añade una mopa que sale hasta 4 cm para llegar al borde, y también la levanta en la alfombra.',
  summary = 'Estación que vacía, lava y seca, y levanta las mopas al pasar por la alfombra. De mascotas, el fabricante no dice nada.'
where slug = 'xiaomi-robot-vacuum-x20-plus';

update public.products set
  navigation = 'Hace el mapa con láser y ve los obstáculos, también junto a los bordes',
  mop_type = 'La mopa sale hasta 4 cm para llegar al rodapié y se levanta en la alfombra. El cepillo corta el pelo',
  for_whom = 'Si quieres que la mopa llegue al rodapié: sale hasta 4 cm y se levanta en la alfombra. La estación lava las mopas con agua caliente y las seca. El cepillo corta el pelo.',
  not_for_whom = 'Si buscas el X20+, más sencillo, este te sobra. Si hay mascota, el fabricante no dice que valga. Para pelo, el Qrevo S5V sí está pensado para eso.',
  summary = 'La mopa llega al rodapié y se aparta en la alfombra. La estación lava en caliente y seca. El cepillo corta el pelo.'
where slug = 'xiaomi-robot-vacuum-x20-max';

update public.products set
  navigation = 'Hace el mapa de la casa con láser',
  mop_type = 'Friega. La estación lava las mopas con agua caliente y las seca con aire caliente',
  for_whom = 'Si quieres que la estación lave las mopas con agua caliente y las seque.',
  not_for_whom = 'No lo elijas si quieres la mopa que sale 4 cm del X20 Max. Si hay alfombra, el Max sí está pensado para eso. De este, el fabricante no lo dice, ni tampoco si hay pelo.',
  summary = 'La estación lava las mopas con agua caliente y las seca. De alfombras y pelo, no dice nada.'
where slug = 'xiaomi-robot-vacuum-x20-pro';
