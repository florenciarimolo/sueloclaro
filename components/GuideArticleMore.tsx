import Link from "next/link";

// Guías añadidas en noviembre de 2026. Cada cifra sale de la ficha del modelo en Supabase, que
// usa los datos de la tienda oficial del fabricante en España (ver supabase/migrations).
// Si una ficha cambia, revisa aquí la frase que la cita.

export function Brands() {
  return (
    <article className="prose-guia">
      <p>
        Entre 250 y 600 euros, las tres marcas venden robots que aspiran y friegan, con
        estaciones parecidas. Ninguna gana en todo. Lo que cambia es qué modelos tiene
        cada una en este tramo y para qué casa está pensado cada uno. Aquí solo se
        compara lo que dicen las fichas: no hemos probado las aplicaciones ni el
        servicio técnico.
      </p>

      <h2>Roborock: la gama más ancha y el cuerpo más bajo</h2>
      <p>
        Tiene seis modelos en el catálogo, de 8.000 Pa a 25.000 Pa. Todos llevan una
        estación que vacía, lava y seca. Es la marca con más modelos pensados para pelo
        de mascota: el{" "}
        <Link href="/robots/roborock-qrevo-s5v">Qrevo S5V</Link>, el{" "}
        <Link href="/robots/roborock-qrevo-s-pro">Qrevo S Pro</Link>, el{" "}
        <Link href="/robots/roborock-qrevo-edget">Qrevo EdgeT</Link> y el{" "}
        <Link href="/robots/roborock-qrevo-2-pro">Qrevo 2 Pro</Link>.
      </p>
      <ul>
        <li>
          El EdgeT mide 7,98 cm, el robot más bajo del catálogo. Entra bajo muebles
          donde los demás, de unos 9,7 cm, no caben.
        </li>
        <li>
          El <Link href="/robots/roborock-qrevo-2-pro">Qrevo 2 Pro</Link> llega a
          25.000 Pa. En la alfombra sube las mopas 1,5 cm o, si lo activas, las deja
          en la estación.
        </li>
        <li>
          El <Link href="/robots/roborock-qv-35a">QV 35A</Link> es la entrada:
          8.000 Pa con estación completa.
        </li>
      </ul>

      <h2>Dreame: mucha succión anunciada y el único de solo carga</h2>
      <p>
        Tiene cinco modelos. Es la única marca del catálogo con un robot que solo
        vuelve a cargarse, el{" "}
        <Link href="/robots/dreame-l10s-pro-gen-3">L10s Pro Gen 3</Link>, pensado para
        un piso pequeño donde no cabe una torre.
      </p>
      <ul>
        <li>
          El <Link href="/robots/dreame-l10s-ultra-gen-3">L10s Ultra Gen 3</Link>{" "}
          anuncia 25.000 Pa, la cifra más alta del catálogo junto al Roborock Qrevo 2
          Pro, y su estación también rellena agua y detergente.
        </li>
        <li>
          El <Link href="/robots/dreame-l10s-ultra-gen-2">L10s Ultra Gen 2</Link> se
          queda en 10.000 Pa, pero su ficha está marcada para pelo y alfombras.
        </li>
        <li>
          El <Link href="/robots/dreame-l40-ultra-ae">L40 Ultra AE</Link> lava la mopa
          a 75 °C y la seca con aire caliente. El{" "}
          <Link href="/robots/dreame-l40-ultra-a">L40 Ultra A</Link> anuncia más
          succión, 24.000 Pa, pero seca al aire y no está marcado para mascotas.
        </li>
      </ul>
      <p>
        Tres de los cinco Dreame están marcados para pelo: los L10s Ultra Gen 2 y
        Gen 3 y el L40 Ultra AE. Todos los que tienen ficha en la tienda oficial
        miden unos 9,7 cm de alto.
      </p>

      <h2>Xiaomi: la serie X20, todo con estación</h2>
      <p>
        Tiene tres modelos, todos de la serie X20 y todos de 9,7 cm:{" "}
        <Link href="/robots/xiaomi-robot-vacuum-x20-plus">X20+</Link> (6.000 Pa),{" "}
        <Link href="/robots/xiaomi-robot-vacuum-x20-pro">X20 Pro</Link> (7.000 Pa) y{" "}
        <Link href="/robots/xiaomi-robot-vacuum-x20-max">X20 Max</Link> (8.000 Pa).
        Las tres estaciones lavan y secan la mopa. El X20+ y el X20 Max la levantan
        al detectar una alfombra. Ninguno de los tres está marcado para pelo de
        mascota.
      </p>
      <p>
        Las tres versiones se confunden a menudo. Si dudas entre ellas, mira{" "}
        <Link href="/comparar/xiaomi-robot-vacuum-x20-plus-o-xiaomi-robot-vacuum-x20-pro">
          X20+ vs X20 Pro
        </Link>{" "}
        o{" "}
        <Link href="/comparar/xiaomi-robot-vacuum-x20-plus-o-xiaomi-robot-vacuum-x20-max">
          X20+ vs X20 Max
        </Link>
        .
      </p>

      <h2>Entonces, ¿cuál?</h2>
      <ul>
        <li>
          Hay mascota: empieza por Roborock (S5V, S Pro, EdgeT, Qrevo 2 Pro) o por los
          Dreame pensados para pelo (L10s Ultra Gen 2 y Gen 3, L40 Ultra AE).
        </li>
        <li>
          No cabe una estación: el Dreame L10s Pro Gen 3 es el único de solo carga.
        </li>
        <li>
          Muebles bajos: el Roborock Qrevo EdgeT, con 7,98 cm.
        </li>
        <li>
          Primera estación sin complicarte: el Xiaomi X20+ o el Roborock QV 35A.
        </li>
      </ul>
      <p>
        Dos marcas distintas en el mismo tramo también se pueden poner lado a lado,
        por ejemplo{" "}
        <Link href="/comparar/dreame-l10s-ultra-gen-3-o-roborock-qrevo-s5v">
          Dreame L10s Ultra Gen 3 vs Roborock Qrevo S5V
        </Link>
        . Todas las parejas están en el <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}

export function Dock() {
  return (
    <article className="prose-guia">
      <p>
        La estación es lo que más cambia el día a día con un robot aspirador. No
        decide cómo aspira, sino cuántas veces tienes que tocarlo tú. En este catálogo,
        trece de los catorce modelos llevan una base que vacía, lava y seca. El único
        que solo carga es el{" "}
        <Link href="/robots/dreame-l10s-pro-gen-3">Dreame L10s Pro Gen 3</Link>.
      </p>

      <h2>Qué hace la estación por ti</h2>
      <ul>
        <li>
          Vacía el depósito de polvo en una bolsa. Según las fichas, la bolsa dura
          varias semanas. Con pelo de mascota se llena antes.
        </li>
        <li>
          Lava la mopa después de fregar. Algunas con agua caliente: el{" "}
          <Link href="/robots/dreame-l40-ultra-ae">Dreame L40 Ultra AE</Link> y el{" "}
          <Link href="/robots/roborock-qrevo-s-pro">Roborock Qrevo S Pro</Link> lavan a
          75 °C, y los Xiaomi X20 Pro y X20 Max también lavan en caliente.
        </li>
        <li>
          Seca la mopa para que no huela. Unas con aire caliente, otras al aire.
        </li>
        <li>
          Rellena el agua del robot. Algunas, además, el detergente, como la del{" "}
          <Link href="/robots/dreame-l10s-ultra-gen-3">Dreame L10s Ultra Gen 3</Link>.
        </li>
      </ul>

      <h2>Qué sigues haciendo tú</h2>
      <p>
        Salvo que el modelo admita un kit de conexión al agua, la estación funciona con
        depósitos: tú rellenas el de agua limpia y
        vacías el de agua sucia, cambias la bolsa de polvo cuando se llena y, de vez
        en cuando, limpias la bandeja donde se lava la mopa. Es menos trabajo que
        vaciar el robot cada día, pero no es cero.
      </p>
      <p>
        También ocupa sitio: es una torre con dos depósitos. Necesita un enchufe y
        espacio delante para que el robot entre recto. Y al vaciar el polvo hace ruido
        unos segundos.
      </p>

      <h2>Cuándo merece la pena</h2>
      <ul>
        <li>
          Hay pelo de mascota: el depósito se llena rápido y la estación evita que el
          robot se pare a media casa.
        </li>
        <li>
          Quieres que friegue a menudo: sin estación, la mopa la aclaras tú cada vez.
        </li>
        <li>
          La casa es grande o tiene varias habitaciones: el robot hace más pasadas
          seguidas sin que lo vacíes.
        </li>
      </ul>

      <h2>Cuándo basta con una base de carga</h2>
      <p>
        Si la torre no cabe, si el piso es pequeño o si te da igual vaciar el
        depósito cada día o dos. Una base de carga es una pieza baja junto a la pared.
        El robot sigue fregando, pero la mopa la lavas tú. Lo explicamos con más
        detalle en la guía de{" "}
        <Link href="/guias/robot-aspirador-piso-pequeno">piso pequeño</Link>.
      </p>
      <p>
        Abajo están los modelos con estación que vacía, lava y seca. Para ver qué
        hace cada estación, abre dos fichas en el{" "}
        <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}

export function Mopping() {
  return (
    <article className="prose-guia">
      <p>
        Casi todos los robots de esta gama friegan. Lo que los diferencia no es si
        friegan, sino tres cosas de la mopa: si llega al borde, si se levanta al
        pisar una alfombra y quién la lava después. No hemos medido cómo queda el
        suelo. Lo que sigue es lo que dice cada ficha.
      </p>

      <h2>Mopas giratorias o mopa que se extiende</h2>
      <p>
        La mayoría usa dos mopas redondas que giran contra el suelo, como el{" "}
        <Link href="/robots/xiaomi-robot-vacuum-x20-plus">Xiaomi X20+</Link> o el{" "}
        <Link href="/robots/roborock-qv-35a">Roborock QV 35A</Link>. El problema de una
        mopa redonda es la esquina: sin ayuda, deja una franja junto al rodapié.
      </p>
      <p>
        Por eso muchos modelos sacan una mopa hacia fuera al llegar al borde:
      </p>
      <ul>
        <li>
          El <Link href="/robots/xiaomi-robot-vacuum-x20-max">Xiaomi X20 Max</Link> y
          el <Link href="/robots/dreame-l40-ultra-a">Dreame L40 Ultra A</Link> la
          sacan hasta unos 4 cm.
        </li>
        <li>
          Los Roborock{" "}
          <Link href="/robots/roborock-qrevo-s5v">Qrevo S5V</Link>,{" "}
          <Link href="/robots/roborock-qrevo-5ae">Qrevo 5AE</Link>,{" "}
          <Link href="/robots/roborock-qrevo-edget">Qrevo EdgeT</Link> y{" "}
          <Link href="/robots/roborock-qrevo-2-pro">Qrevo 2 Pro</Link> tienen una mopa
          que llega al rodapié.
        </li>
        <li>
          Los Dreame L10s Ultra Gen 2 y Gen 3, el L40 Ultra AE y el L10s Pro Gen 3
          también la alargan hacia el borde.
        </li>
      </ul>

      <h2>Cuánto se levanta en la alfombra</h2>
      <p>
        Si el robot friega y aspira en la misma pasada, una mopa que no se levanta
        moja la alfombra. Esto dicen los fabricantes:
      </p>
      <ul>
        <li>
          Menos de 1 cm en el{" "}
          <Link href="/robots/dreame-l10s-pro-gen-3">Dreame L10s Pro Gen 3</Link>.
        </li>
        <li>
          1 cm en los Roborock S5V, S Pro, 5AE, EdgeT y QV 35A.
        </li>
        <li>
          10,5 mm en los Dreame L10s Ultra Gen 2 y Gen 3, L40 Ultra A y L40 Ultra AE.
        </li>
        <li>
          1,5 cm en el{" "}
          <Link href="/robots/roborock-qrevo-2-pro">Roborock Qrevo 2 Pro</Link>, que
          además puede dejar las mopas en la estación si lo activas en la aplicación.
        </li>
        <li>
          Los Xiaomi X20+ y X20 Max dicen que las levantan, pero no cuánto. Del X20
          Pro, la ficha no lo dice.
        </li>
      </ul>
      <p>
        Si tu alfombra es gruesa, ni 1,5 cm bastan. Ahí lo más seguro es marcarla en
        el mapa como zona sin fregar. Tienes más detalle en la guía de{" "}
        <Link href="/guias/robot-aspirador-alfombras">alfombras</Link>.
      </p>

      <h2>Quién lava la mopa</h2>
      <p>
        Una mopa sucia friega con suciedad. Si la estación la lava y la seca, cada
        pasada empieza limpia y no huele. Si solo carga, la aclaras tú. En la guía
        sobre la{" "}
        <Link href="/guias/robot-aspirador-base-autovaciado">base de autovaciado</Link>{" "}
        está qué hace cada tipo de estación.
      </p>
      <p>
        Si tienes madera en el suelo, lee también la guía de{" "}
        <Link href="/guias/robot-aspirador-parquet">parquet y tarima</Link>.
      </p>
    </article>
  );
}

export function LowFurniture() {
  return (
    <article className="prose-guia">
      <p>
        Debajo del sofá y de la cama es donde más polvo se acumula y donde menos
        se friega a mano. Que el robot quepa ahí depende de un número: su altura. Y
        de otro que tienes que medir tú: el hueco real.
      </p>

      <h2>Cómo medir el hueco</h2>
      <ul>
        <li>
          Mide el punto más bajo, no el borde del mueble. En un sofá suele ser un
          travesaño de madera por dentro; en una cama, el somier.
        </li>
        <li>
          Mide en varios sitios. Los suelos no siempre están nivelados y algunos
          muebles se hunden en el centro.
        </li>
        <li>
          Si el hueco es casi igual que la altura del robot, puede entrar y quedarse
          encajado. Deja algo de margen.
        </li>
      </ul>

      <h2>Cuánto mide cada robot</h2>
      <p>
        El más bajo del catálogo es el{" "}
        <Link href="/robots/roborock-qrevo-edget">Roborock Qrevo EdgeT</Link>: 7,98 cm.
        Todos los demás con altura publicada están entre 9,65 y 9,72 cm:
      </p>
      <ul>
        <li>
          9,65 cm: los Roborock{" "}
          <Link href="/robots/roborock-qrevo-s5v">Qrevo S5V</Link>,{" "}
          <Link href="/robots/roborock-qrevo-s-pro">Qrevo S Pro</Link> y{" "}
          <Link href="/robots/roborock-qv-35a">QV 35A</Link>. El Qrevo 2 Pro, 9,66 cm.
        </li>
        <li>
          9,7 cm: los Dreame L10s Pro Gen 3, L10s Ultra Gen 3 y L40 Ultra AE, y los
          tres Xiaomi X20. El Dreame L10s Ultra Gen 2, 9,72 cm.
        </li>
      </ul>
      <p>
        Entre 9,65 y 9,72 cm hay menos de un milímetro: en la práctica, si cabe uno,
        caben todos. Así que si tu hueco está entre 8 y 9,7 cm, en este catálogo solo
        entra el EdgeT. Si mide más de 9,7 cm, la altura deja de decidir y puedes
        elegir por otras cosas.
      </p>
      <p>
        Las alturas son las que publica cada fabricante en su tienda oficial de
        España, salvo la del EdgeT, que sale de su ficha en Amazon. Del Roborock
        Qrevo 5AE y del Dreame L40 Ultra A no hemos encontrado una ficha oficial con
        la altura, así que no aparecen en la tabla de abajo.
      </p>

      <h2>Cuando el sofá es muy bajo</h2>
      <p>
        Si el hueco no llega a 8 cm, ningún robot de este catálogo va a entrar. Hay
        dos salidas: subir el mueble con unos tacos o marcar esa zona en el mapa
        para que el robot no lo intente y no se quede atascado.
      </p>
      <p>
        Para comparar la altura de dos modelos, usa el{" "}
        <Link href="/comparar/roborock-qrevo-edget-o-roborock-qrevo-s5v">
          Qrevo EdgeT vs Qrevo S5V
        </Link>{" "}
        o el <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}

export function Navigation() {
  return (
    <article className="prose-guia">
      <p>
        Las fichas mezclan siglas: LiDAR, LDS, SLAM, luz estructurada, cámara RGB.
        No son marcas rivales. Responden a dos preguntas distintas: cómo sabe el
        robot dónde está y cómo ve lo que hay en el suelo.
      </p>

      <h2>El mapa: láser</h2>
      <p>
        Casi todos los robots de esta gama llevan un láser que mide distancias a las
        paredes y dibuja el plano de la casa. Las fichas lo llaman LiDAR, LDS o
        «láser». Con ese mapa el robot limpia por habitaciones, en orden, y te deja
        marcar zonas a las que no debe entrar.
      </p>
      <p>
        El láser ve paredes y muebles grandes. Lo que no ve bien es lo que está a ras
        de suelo y es pequeño.
      </p>

      <h2>Los obstáculos: luz estructurada y cámara</h2>
      <p>
        Para no tragarse un cable, un calcetín o el juguete del perro, algunos
        modelos añaden un sensor frontal. La luz estructurada proyecta un patrón y
        calcula el volumen de lo que tiene delante. La cámara, además, intenta
        reconocer qué es.
      </p>
      <ul>
        <li>
          El <Link href="/robots/roborock-qrevo-s5v">Roborock Qrevo S5V</Link> hace el
          mapa con láser y esquiva obstáculos con luz estructurada.
        </li>
        <li>
          Los Roborock{" "}
          <Link href="/robots/roborock-qrevo-s-pro">Qrevo S Pro</Link> y{" "}
          <Link href="/robots/roborock-qrevo-2-pro">Qrevo 2 Pro</Link> esquivan con
          Reactive Tech, que también usa luz estructurada.
        </li>
        <li>
          El <Link href="/robots/roborock-qrevo-edget">Roborock Qrevo EdgeT</Link> usa
          luz estructurada y una cámara.
        </li>
        <li>
          El <Link href="/robots/xiaomi-robot-vacuum-x20-max">Xiaomi X20 Max</Link>{" "}
          hace el mapa con láser y ve los obstáculos, también junto a los bordes.
        </li>
        <li>
          El <Link href="/robots/roborock-qv-35a">Roborock QV 35A</Link> dice que
          esquiva cables, zapatos y muebles, y los Dreame L10s Ultra Gen 3 y L40 Ultra
          AE, que esquivan lo que hay en el suelo.
        </li>
      </ul>
      <p>
        Si te preocupa tener una cámara recorriendo la casa, fíjate en si la ficha
        habla de cámara y en qué dice la marca sobre las imágenes que toma.
      </p>

      <h2>Qué pesa más en tu casa</h2>
      <ul>
        <li>
          Muchas cosas por el suelo (cables, juguetes, mascotas): busca un modelo que
          diga que esquiva obstáculos.
        </li>
        <li>
          Casa ordenada pero con varias habitaciones: el mapa láser es lo
          importante, y lo llevan casi todos.
        </li>
        <li>
          Más de una planta: mira si guarda varios mapas. Está en la guía de{" "}
          <Link href="/guias/robot-aspirador-varias-plantas">casa de dos plantas</Link>.
        </li>
      </ul>
      <p>
        Si la ficha no dice que esquiva obstáculos, no lo des por hecho. En la tabla
        de abajo está la navegación que anuncia cada modelo.
      </p>
    </article>
  );
}

export function Floors() {
  return (
    <article className="prose-guia">
      <p>
        Un robot aspirador puede limpiar una casa de dos plantas, pero no sube
        escaleras. Lo llevas tú de una planta a otra. Lo que importa es si recuerda
        el mapa de cada planta y qué pasa con la estación, que se queda abajo.
      </p>

      <h2>Varios mapas</h2>
      <p>
        Si el robot guarda varios mapas, al dejarlo en la otra planta reconoce dónde
        está y limpia por habitaciones sin volver a explorar. Si solo guarda uno,
        tendrá que rehacer el mapa cada vez que cambies de planta.
      </p>
      <p>
        En este catálogo lo dicen en la ficha el{" "}
        <Link href="/robots/roborock-qrevo-s5v">Roborock Qrevo S5V</Link>, que guarda
        hasta cuatro mapas, el{" "}
        <Link href="/robots/dreame-l10s-ultra-gen-2">Dreame L10s Ultra Gen 2</Link> y
        el <Link href="/robots/xiaomi-robot-vacuum-x20-plus">Xiaomi X20+</Link>. En
        el resto, la ficha que revisamos no lo menciona. No quiere decir que no
        puedan, pero no lo des por hecho.
      </p>

      <h2>La estación se queda en una planta</h2>
      <p>
        En la planta sin estación el robot funciona con su batería y su depósito. Al
        terminar no puede vaciarse ni lavar la mopa allí: tienes que bajarlo para
        que la base haga su trabajo. Por eso conviene poner la estación en la planta
        que más se ensucia, normalmente la de la cocina y el salón.
      </p>
      <p>
        Si la planta de arriba son solo dormitorios con poco tránsito, una pasada a
        la semana suele bastar.
      </p>

      <h2>Escaleras y desniveles</h2>
      <p>
        Todos los robots llevan sensores para no caerse por el borde de una escalera.
        Lo que no hacen es limpiar los peldaños. Si en la casa hay escalones sueltos
        entre zonas, márcalos en el mapa.
      </p>
      <p>
        Abajo están los modelos cuya ficha dice que guardan varios mapas o varias
        plantas. Para el resto de la navegación, mira la guía de{" "}
        <Link href="/guias/robot-aspirador-navegacion-laser-camara">
          láser, luz estructurada o cámara
        </Link>
        .
      </p>
    </article>
  );
}

export function Parquet() {
  return (
    <article className="prose-guia">
      <p>
        La madera no se lleva bien con el agua estancada. Un robot que friega puede
        servir para parquet o tarima, pero con dos condiciones: poca agua y una mopa
        que no se quede húmeda. No hemos probado ningún modelo sobre madera. Esto es
        lo que conviene mirar.
      </p>

      <h2>Lo primero: tu suelo, no el robot</h2>
      <p>
        Hay parquet barnizado, aceitado y tarima flotante. No todos aguantan lo
        mismo. Antes de dejar que un robot friegue, mira qué dice el fabricante o el
        instalador de tu suelo sobre fregar en húmedo y qué productos admite. Si
        desaconseja el agua, configura el robot para que solo aspire.
      </p>

      <h2>Poca agua y regulable</h2>
      <p>
        Comprueba en la ficha o en el manual que el robot deja elegir cuánta agua
        suelta. En madera, empieza por el nivel más bajo y prueba en una zona
        poco visible. Si ves marcas o el suelo tarda en secarse, baja el agua o
        desactiva el fregado en esa habitación.
      </p>
      <p>
        Usa solo el detergente que recomiende el fabricante del robot. Uno casero
        puede atascar los conductos de la estación.
      </p>

      <h2>Que la mopa se seque entre pasadas</h2>
      <p>
        Si la mopa se queda húmeda en la estación, huele y empieza la siguiente
        pasada más mojada. Por eso aquí aparecen solo modelos cuya base lava y seca
        la mopa. Algunas la secan con aire caliente, como la del{" "}
        <Link href="/robots/dreame-l40-ultra-ae">Dreame L40 Ultra AE</Link> o la del{" "}
        <Link href="/robots/roborock-qrevo-s-pro">Roborock Qrevo S Pro</Link>.
      </p>

      <h2>Alfombras sobre la madera</h2>
      <p>
        Si hay alfombras encima del parquet, la mopa tiene que levantarse al
        pisarlas para no mojarlas. Cuánto se levanta cada modelo está en la guía de{" "}
        <Link href="/guias/robot-aspirador-que-friega">cómo elegir la mopa</Link>.
      </p>
      <p>
        Abajo están los modelos con estación que lava y seca. Para comparar dos, usa
        el <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}
