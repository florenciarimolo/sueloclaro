import Link from "next/link";
import {
  Brands,
  Dock,
  Floors,
  LowFurniture,
  Mopping,
  Navigation,
  Parquet,
} from "@/components/GuideArticleMore";
import type { GuideSlug } from "@/lib/format";

export function GuideArticle({ slug }: { slug: GuideSlug }) {
  switch (slug) {
    case "como-elegir-robot-aspirador-gama-media":
      return <HowToChoose />;
    case "robot-aspirador-con-mascotas":
      return <Pets />;
    case "robot-aspirador-alfombras":
      return <Carpets />;
    case "robot-aspirador-piso-pequeno":
      return <SmallFlat />;
    case "roborock-dreame-o-xiaomi":
      return <Brands />;
    case "robot-aspirador-base-autovaciado":
      return <Dock />;
    case "robot-aspirador-que-friega":
      return <Mopping />;
    case "robot-aspirador-muebles-bajos":
      return <LowFurniture />;
    case "robot-aspirador-navegacion-laser-camara":
      return <Navigation />;
    case "robot-aspirador-varias-plantas":
      return <Floors />;
    case "robot-aspirador-parquet":
      return <Parquet />;
  }
}

function HowToChoose() {
  return (
    <article className="prose-guia">
      <p>
        Aquí no hay un ranking. Se elige por lo que quieres dejar de hacer a
        mano y por el sitio que tienes en casa. Un robot de esta gama, entre
        250 y 600 euros, suele aspirar y fregar. Lo que de verdad cambia es
        quién limpia la mopa y el depósito, si hay pelo o alfombras, y si el
        robot cabe bajo el sofá.
      </p>

      <h2>Empieza por lo que quieres dejar de hacer</h2>
      <p>
        El número de aspiración lo pone cada marca y no dice cómo quedará tu
        suelo. Lo que notas cada día es la base. Hay tres maneras de vivir
        con ella:
      </p>
      <ul>
        <li>
          <Link href="/robots?base=none">Solo carga</Link>: el robot vuelve a
          enchufarse. El depósito y la mopa los atiendes tú.
        </li>
        <li>
          <Link href="/robots?base=empty">Vacía solo el polvo</Link>: lo deja
          en una bolsa de la estación durante varias semanas. Tú sigues
          lavando la mopa.
        </li>
        <li>
          <Link href="/robots?base=wash_dry">Vacía, lava y seca</Link>: además
          lava la mopa y la deja seca para el siguiente ciclo.
        </li>
      </ul>
      <p>
        Si lo que te pesa es fregar a mano, una estación que lava y seca te
        quita más trabajo que un robot que “aspira más”. Si el piso es
        estrecho, esa estación puede no caber. Entonces tiene sentido uno que
        solo se enchufa. En este catálogo el único es el{" "}
        <Link href="/robots/dreame-l10s-pro-gen-3">Dreame L10s Pro Gen 3</Link>.
        Una estación que vacía, lava y seca es, por ejemplo, el{" "}
        <Link href="/robots/roborock-qrevo-s5v">Roborock Qrevo S5V</Link>.
      </p>

      <h2>Cómo se mueve y cómo friega</h2>
      <p>
        Con pelo y con alfombra importa más que el cepillo no se haga una
        madeja, y que la mopa no siga húmeda encima, que el número que anuncia
        la marca.
      </p>
      <p>
        El mapa es lo que decide si recorre la casa en orden o si da vueltas
        entre las sillas. Algunos se orientan con láser. Otros, además, ven
        un cable o un zapato y lo rodean. Si el modelo no lo dice, no lo des
        por hecho.
      </p>
      <p>
        Muchos friegan con mopas que giran. La diferencia es si llegan al
        rodapié y si se levantan al pisar una alfombra. Si no se levantan, la
        dejan húmeda.
      </p>

      <h2>Tres preguntas de casa</h2>
      <p>
        Antes de abrir dos fichas en el{" "}
        <Link href="/comparar">comparador</Link>, responde esto:
      </p>
      <ul>
        <li>
          ¿Hay perro o gato? Entonces mira{" "}
          <Link href="/guias/robot-aspirador-con-mascotas">
            pelo de mascota
          </Link>
          .
        </li>
        <li>
          ¿Hay alfombras que quieres aspirar, no rodear? Entonces mira{" "}
          <Link href="/guias/robot-aspirador-alfombras">alfombras</Link>.
        </li>
        <li>
          ¿El recibidor o el baño no admiten una torre? Entonces mira{" "}
          <Link href="/guias/robot-aspirador-piso-pequeno">piso pequeño</Link>.
        </li>
      </ul>
      <p>
        Un mismo modelo puede servir para más de una de estas casas.
      </p>

      <h2>Cómo usar las fichas</h2>
      <p>
        Cada modelo dice para quién es y para quién no. Léelo antes de la
        tabla. Compara la base, cómo friega y si cabe bajo los muebles. El
        que anuncia más aspiración no gana por eso.
      </p>
    </article>
  );
}

function Pets() {
  return (
    <article className="prose-guia">
      <p>
        El pelo no es polvo. Se enreda en el cepillo, atasca el tubo y llena
        el depósito antes. Con perro o gato, el robot que te sirve es el que
        puedes dejar varios días sin abrirlo cada tarde.
      </p>

      <h2>Un botón que diga “mascotas” no basta</h2>
      <p>
        Ese modo no sustituye tres cosas de la máquina:
      </p>
      <ul>
        <li>
          Un cepillo que no haga una madeja, o que corte el pelo. Si el modelo
          habla de un cepillo de goma o de uno que corta, fíate de eso, no del
          eslogan.
        </li>
        <li>
          Una base que vacíe el depósito. Con pelo se llena antes. Si la
          estación lo vacía sola, el robot no se para a media casa.
        </li>
        <li>
          Que la mopa se levante en la alfombra. El pelo se queda en el tejido;
          si la mopa va húmeda, lo apelmaza.
        </li>
      </ul>
      <p>
        Un cepillo que se empasta no se arregla porque la marca anuncie más
        fuerza. El{" "}
        <Link href="/robots/dreame-l10s-ultra-gen-2">Dreame L10s Ultra Gen 2</Link>{" "}
        y el{" "}
        <Link href="/robots/roborock-qrevo-s5v">Roborock Qrevo S5V</Link> están
        pensados para pelo, y no son los que más aspiración anuncian. En cada
        uno se lee qué hace el cepillo, la mopa y la base.
      </p>

      <h2>Pelo largo, pelo corto y varios animales</h2>
      <p>
        El pelo corto llena el filtro. El largo se enrolla en el cepillo. Si
        hay de los dos, mira primero el cepillo y si alguien vacía el
        depósito por ti. En un piso pequeño, con un solo animal, puedes
        apañarte vaciándolo a menudo. En uno grande, con dos perros, mejor una
        base que lo vacíe sola.
      </p>
      <p>
        También importa que no empuje el comedero, los juguetes o el cable del
        rascador debajo del sofá. Algunos los ven y los rodean. Si el modelo
        no dice que esquive, no des por hecho que lo hace.
      </p>

      <h2>Qué no promete esta guía</h2>
      <p>
        Abajo están los que encajan si hay pelo. Para poner dos lado a lado,
        usa el{" "}
        <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}

function Carpets() {
  return (
    <article className="prose-guia">
      <p>
        Una alfombra fina en el salón no es un felpudo grueso en la entrada.
        En la fina, lo que importa es que la mopa no la deje húmeda. En el
        felpudo grueso, a veces es mejor decirle que no pase.
      </p>

      <h2>Que la mopa no moje la alfombra</h2>
      <p>
        Si friega y aspira a la vez, una mopa mojada sobre la alfombra deja
        una franja oscura y olor a cerrado. Por eso aquí están los que la
        levantan o la apartan. Unos la suben menos de un centímetro, otros un
        poco más. Cuánto, está en cada modelo.
      </p>
      <p>
        El{" "}
        <Link href="/robots/xiaomi-robot-vacuum-x20-plus">Xiaomi X20+</Link>{" "}
        está pensado para alfombra y levanta las mopas al verla. El{" "}
        <Link href="/robots/roborock-qrevo-2-pro">Roborock Qrevo 2 Pro</Link>{" "}
        puede subir la potencia al pasar por ella y, si lo activas, dejar las
        mopas en la estación antes de aspirarla. Una mopa que sigue húmeda
        estropea la alfombra aunque la marca diga que aspira más.
      </p>

      <h2>Que no la cruce una y otra vez</h2>
      <p>
        Algunos aprietan más cuando notan la alfombra. Otros te dejan marcar
        en el mapa una zona por la que no quieres que pasen. Si hay una que
        no quieres mojar, dibujarla tú vale más que confiar en que la vea
        solo. El mapa ayuda a no repasarla diez veces. No sustituye un borde
        bien marcado en la aplicación.
      </p>
      <p>
        Si el modelo dice cuánto mide, compáralo con el hueco bajo el sofá. El
        EdgeT mide 7,98 cm y el S Pro, 9,65 cm: el primero entra donde el
        segundo no. El canto de una alfombra gruesa es otro obstáculo, y aquí
        no lo medimos.
      </p>

      <h2>Felpudos y moquetas</h2>
      <p>
        Un felpudo de pelo largo o una moqueta de pared a pared no son el caso
        de esta guía. Ahí el robot se queda enganchado o se come el fleco.
        Abajo se habla de alfombras de casa. Si el fabricante precisa «pelo
        bajo», es ese caso. Si el modelo puede evitar alfombras, úsalo en las
        que no quieras que toque.
      </p>
      <p>
        Para ver lado a lado cómo friegan, si levantan la mopa y qué hace la
        base, abre el{" "}
        <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}

function SmallFlat() {
  return (
    <article className="prose-guia">
      <p>
        En un piso de un dormitorio el robot cabe. La estación, a veces no. El
        error habitual es elegir primero la torre que lava y seca y descubrir
        que ocupa el único rincón libre junto al cuadro eléctrico.
      </p>

      <h2>Mide el hueco de la base</h2>
      <p>
        Una estación que vacía, lava y seca es ancha y alta. Necesita aire
        alrededor, un enchufe y un suelo nivelado. En un recibidor estrecho
        suele ganar un robot que solo vuelve a cargarse: la base es una rampa
        baja. En este catálogo ese modelo es el{" "}
        <Link href="/robots/dreame-l10s-pro-gen-3">Dreame L10s Pro Gen 3</Link>,
        pensado para piso pequeño. De su altura, la ficha que revisamos no
        dice nada. El más bajo del que tenemos medida es el{" "}
        <Link href="/robots/roborock-qrevo-edget">Roborock Qrevo EdgeT</Link>,
        7,98 cm, pero su estación vacía, lava y seca: lo que tienes que medir
        es la torre, no el robot. El que solo se enchufa también friega. El
        depósito y la mopa los limpias tú, a cambio de no regalarle un rincón
        a la estación.
      </p>
      <p>
        Si aun así quieres que vacíe solo, pon la estación donde ya dejas el
        cubo: lavadero, terraza interior, hueco de armario. No la pongas
        detrás de una puerta que se abre a tope.
      </p>

      <h2>Altura bajo sofá y cama</h2>
      <p>
        En un piso pequeño el polvo se esconde bajo los pocos muebles que hay.
        Si el modelo dice cuánto mide, compáralo con el hueco real. El EdgeT,
        con 7,98 cm, entra donde el S Pro, con 9,65 cm, no. Si no lo dice,
        mídelo en casa antes de comprar.
      </p>
      <p>
        Guardar un mapa de otra planta sirve de poco si solo hay una. Sirve
        más que no se atasque entre las sillas del salón. Ahí, que esquive,
        pesa más que acordarse de un segundo piso.
      </p>

      <h2>Menos metros, más frecuencia</h2>
      <p>
        Un piso pequeño se ensucia igual de rápido si hay calle o mascota,
        pero el robot tarda menos en dar la vuelta. Puedes ponerle un pase
        corto cada día en vez de uno largo a la semana. Así necesitas menos
        una estación enorme, siempre que aceptes vaciar el depósito.
      </p>
      <p>
        Abajo están los que encajan cuando hay poco sitio para la base. No es
        un ranking de tamaño. Para ver la altura y la base de dos modelos, usa
        el{" "}
        <Link href="/comparar">comparador</Link>.
      </p>
    </article>
  );
}
