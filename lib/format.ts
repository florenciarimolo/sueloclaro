import type { DockKind } from "@/lib/database.types";

export function formatSuction(pa: number): string {
  return `${pa.toLocaleString("es-ES", { useGrouping: "always" })} Pa`;
}

export function formatHeight(heightMm: number | string | null): string {
  if (heightMm == null || heightMm === "") return "No la dicen";
  const mm = typeof heightMm === "number" ? heightMm : Number(heightMm);
  if (!Number.isFinite(mm)) return "No la dicen";
  const text = (mm / 10).toLocaleString("es-ES", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return `${text} cm`;
}

export function formatDock(dock: DockKind): string {
  switch (dock) {
    case "none":
      return "Solo carga";
    case "empty":
      return "Vacía el polvo";
    case "wash_dry":
      return "Vacía, lava y seca";
  }
}

export function formatYesNo(value: boolean): string {
  return value ? "Sí" : "No";
}

export const GUIDE_SLUGS = [
  "como-elegir-robot-aspirador-gama-media",
  "robot-aspirador-con-mascotas",
  "robot-aspirador-alfombras",
  "robot-aspirador-piso-pequeno",
  "roborock-dreame-o-xiaomi",
  "robot-aspirador-base-autovaciado",
  "robot-aspirador-que-friega",
  "robot-aspirador-muebles-bajos",
  "robot-aspirador-navegacion-laser-camara",
  "robot-aspirador-varias-plantas",
  "robot-aspirador-parquet",
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export const GUIDE_FILTERS: Record<
  GuideSlug,
  { pet_hair?: boolean; carpets?: boolean; small_flat?: boolean; dock?: DockKind }
> = {
  "como-elegir-robot-aspirador-gama-media": {},
  "robot-aspirador-con-mascotas": { pet_hair: true },
  "robot-aspirador-alfombras": { carpets: true },
  "robot-aspirador-piso-pequeno": { small_flat: true },
  "roborock-dreame-o-xiaomi": {},
  "robot-aspirador-base-autovaciado": { dock: "wash_dry" },
  "robot-aspirador-que-friega": {},
  "robot-aspirador-muebles-bajos": {},
  "robot-aspirador-navegacion-laser-camara": {},
  "robot-aspirador-varias-plantas": {},
  "robot-aspirador-parquet": { dock: "wash_dry" },
};

type GuideProduct = { navigation: string; height_mm: number | string | null };

/** Criterio extra, sobre los campos de la ficha, para guías que no se resuelven con un booleano. */
/** Orden inicial de la tabla de modelos cuando no es «más aspiración». */
export const GUIDE_TABLE_SORT: Partial<Record<GuideSlug, "height" | "name">> = {
  "robot-aspirador-muebles-bajos": "height",
};

export const GUIDE_PICK: Partial<Record<GuideSlug, <T extends GuideProduct>(items: T[]) => T[]>> = {
  "robot-aspirador-muebles-bajos": (items) =>
    items.filter((item) => item.height_mm != null && item.height_mm !== ""),
  "robot-aspirador-varias-plantas": (items) =>
    items.filter((item) => /plantas|mapas/i.test(item.navigation)),
};

export const GUIDE_META: Record<
  GuideSlug,
  { title: string; description: string; listingHref?: string }
> = {
  "como-elegir-robot-aspirador-gama-media": {
    title: "Cómo elegir un robot aspirador de gama media",
    description:
      "Criterios para elegir un robot aspirador Roborock, Dreame o Xiaomi entre 250 y 600 euros.",
    listingHref: "/robots",
  },
  "robot-aspirador-con-mascotas": {
    title: "Robot aspirador para pelo de mascota",
    description:
      "Qué mirar en un robot aspirador de gama media si hay pelo de mascota en casa.",
    listingHref: "/robots?mascotas=1",
  },
  "robot-aspirador-alfombras": {
    title: "Robot aspirador para alfombras",
    description:
      "Qué mirar en un robot aspirador de gama media si hay alfombras en casa.",
    listingHref: "/robots?alfombras=1",
  },
  "robot-aspirador-piso-pequeno": {
    title: "Robot aspirador para piso pequeño",
    description:
      "Qué mirar en un robot aspirador de gama media si el piso es pequeño o mediano.",
    listingHref: "/robots?piso=1",
  },
  "roborock-dreame-o-xiaomi": {
    title: "Roborock, Dreame o Xiaomi: qué marca elegir en gama media",
    description:
      "Qué ofrece cada marca entre 250 y 600 euros: succión, base, mascotas, alfombras y altura, modelo a modelo.",
    listingHref: "/robots",
  },
  "robot-aspirador-base-autovaciado": {
    title: "¿Merece la pena un robot aspirador con base que vacía, lava y seca?",
    description:
      "Qué te quita de encima una estación de autovaciado y lavado, qué sigues haciendo tú y cuándo basta con una base de carga.",
    listingHref: "/robots?base=wash_dry",
  },
  "robot-aspirador-que-friega": {
    title: "Robot aspirador que friega: cómo elegir la mopa",
    description:
      "Mopas giratorias, brazos que llegan al borde, cuánto se levantan en la alfombra y quién las lava. Lo que dice cada ficha.",
    listingHref: "/robots",
  },
  "robot-aspirador-muebles-bajos": {
    title: "Robot aspirador para muebles bajos: cuánto mide cada uno",
    description:
      "Cómo medir el hueco bajo el sofá o la cama y qué altura da el fabricante de cada robot de gama media.",
    listingHref: "/robots",
  },
  "robot-aspirador-navegacion-laser-camara": {
    title: "Navegación del robot aspirador: láser, luz estructurada o cámara",
    description:
      "Qué hace el láser que dibuja el mapa, qué añaden la luz estructurada y la cámara, y qué usa cada modelo de gama media.",
    listingHref: "/robots",
  },
  "robot-aspirador-varias-plantas": {
    title: "Robot aspirador para una casa de dos plantas",
    description:
      "Qué significa que guarde mapas de varias plantas, qué pasa con la estación en el otro piso y qué modelos lo dicen en su ficha.",
    listingHref: "/robots",
  },
  "robot-aspirador-parquet": {
    title: "Robot aspirador para parquet y tarima",
    description:
      "Cómo fregar madera con un robot sin empaparla: poca agua, mopa seca entre pasadas y las instrucciones de tu suelo.",
    listingHref: "/robots?base=wash_dry",
  },
};

export function productSearchTitle(name: string): string {
  return `${name}: para quién es`;
}

export function clipMetaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim();
  return `${trimmed}…`;
}

export function productMetaDescription(product: {
  summary: string;
  for_whom: string;
}): string {
  return clipMetaDescription(`${product.summary} ${product.for_whom}`);
}

export const GUIDE_FAQ: Record<GuideSlug, { question: string; answer: string }[]> = {
  "como-elegir-robot-aspirador-gama-media": [
    {
      question: "¿Qué miro primero al elegir un robot aspirador de gama media?",
      answer:
        "Qué quieres dejar de hacer a mano. Si la base solo carga, el depósito y la mopa los limpias tú. Si vacía, lava y seca, lo hace ella. Eso se nota más que el número de aspiración.",
    },
    {
      question: "¿Los robots de esta gama aspiran y friegan?",
      answer:
        "Los Roborock, Dreame y Xiaomi de este catálogo, entre 250 y 600 euros, aspiran y friegan. La diferencia está en la base, el pelo, las alfombras y la altura.",
    },
  ],
  "robot-aspirador-con-mascotas": [
    {
      question: "¿Qué robot aspirador sirve si hay pelo de perro o gato?",
      answer:
        "Uno con cepillo que no trence el pelo, base que vacíe el depósito y mopa que se levante en la alfombra. Un modo llamado mascotas no sustituye esas tres cosas.",
    },
    {
      question: "¿Hace falta el modelo que más potencia anuncia si hay pelo?",
      answer:
        "No. Hace falta un cepillo que no haga una madeja, una base que vacíe el depósito y una mopa que no empape la alfombra. Hay modelos pensados para pelo que no son los que más aspiración anuncian.",
    },
  ],
  "robot-aspirador-alfombras": [
    {
      question: "¿Un robot aspirador puede fregar si hay alfombras?",
      answer:
        "Sí, si levanta la mopa al detectarlas. Si la mopa sigue húmeda sobre el tejido, deja una franja oscura.",
    },
    {
      question: "¿El que anuncia más potencia aspira mejor la alfombra?",
      answer:
        "No lo sabemos: esa cifra la pone la marca, no la hemos medido en una alfombra. Lo que evita dejarla húmeda es que la mopa se levante o se quede en la base.",
    },
  ],
  "robot-aspirador-piso-pequeno": [
    {
      question: "¿Cabe la estación de un robot aspirador en un piso pequeño?",
      answer:
        "A menudo no. Una torre que vacía, lava y seca necesita ancho, alto y un enchufe. Si el hueco no da, un modelo que solo se carga ocupa menos.",
    },
    {
      question: "¿Qué modelo del catálogo está pensado para poco espacio?",
      answer:
        "El Dreame L10s Pro Gen 3. Solo se enchufa y está pensado para un piso pequeño. De la altura, el fabricante no dice nada en la ficha que revisamos.",
    },
  ],
  "roborock-dreame-o-xiaomi": [
    {
      question: "¿Qué marca es mejor, Roborock, Dreame o Xiaomi?",
      answer:
        "Ninguna gana en todo. En este catálogo, Roborock tiene la gama más ancha y el robot más bajo; Dreame, el único modelo de solo carga y mucha succión anunciada; Xiaomi, la serie X20, con estación en los tres y menos succión. Roborock tiene cuatro modelos pensados para pelo; Dreame, tres; Xiaomi no lo dice de ninguno.",
    },
    {
      question: "¿Comparáis la aplicación o el servicio técnico de cada marca?",
      answer:
        "No. No los hemos probado, así que esta guía solo compara lo que dice la ficha de cada modelo.",
    },
  ],
  "robot-aspirador-base-autovaciado": [
    {
      question: "¿Una base de autovaciado hace que no tenga que tocar el robot?",
      answer:
        "No del todo. Vacía el polvo en una bolsa que cambias cada varias semanas, y si lava la mopa, tú rellenas el depósito de agua limpia y vacías el de agua sucia.",
    },
    {
      question: "¿Cuándo basta con una base que solo carga?",
      answer:
        "Cuando la estación no cabe o el piso es pequeño y no te importa vaciar el depósito y aclarar la mopa a menudo.",
    },
  ],
  "robot-aspirador-que-friega": [
    {
      question: "¿Un robot aspirador friega igual que una fregona?",
      answer:
        "No lo hemos medido. Lo que sí se puede comparar es si la mopa llega al borde, si se levanta en la alfombra y si la base la lava y la seca.",
    },
    {
      question: "¿Cuánto tiene que levantarse la mopa en la alfombra?",
      answer:
        "Depende del grosor de tu alfombra. En este catálogo van de menos de 1 cm a 1,5 cm, y el Roborock Qrevo 2 Pro puede dejar las mopas en la estación.",
    },
  ],
  "robot-aspirador-muebles-bajos": [
    {
      question: "¿Cómo sé si un robot aspirador cabe debajo de mi sofá?",
      answer:
        "Mide el punto más bajo del hueco, que suele ser un travesaño y no el borde del sofá, y compáralo con la altura que da el fabricante.",
    },
    {
      question: "¿Cuál es el más bajo del catálogo?",
      answer:
        "El Roborock Qrevo EdgeT, con 7,98 cm. Todos los demás con altura publicada miden entre 9,65 y 9,72 cm.",
    },
  ],
  "robot-aspirador-navegacion-laser-camara": [
    {
      question: "¿Es mejor un robot aspirador con láser o con cámara?",
      answer:
        "Hacen cosas distintas. El láser dibuja el mapa de la casa; la luz estructurada y la cámara sirven para ver obstáculos bajos, como un cable o un calcetín. Muchos modelos combinan las dos cosas.",
    },
    {
      question: "¿Todos los robots de esta gama esquivan cables?",
      answer:
        "No todos lo dicen. Si la ficha no habla de esquivar obstáculos, no lo des por hecho.",
    },
  ],
  "robot-aspirador-varias-plantas": [
    {
      question: "¿Un robot aspirador puede limpiar dos plantas?",
      answer:
        "Sí, si guarda varios mapas, pero tienes que subirlo o bajarlo tú. La estación se queda en una planta.",
    },
    {
      question: "¿Qué modelos del catálogo dicen que guardan varios mapas?",
      answer:
        "El Roborock Qrevo S5V, que guarda hasta cuatro, el Dreame L10s Ultra Gen 2 y el Xiaomi X20+. En los demás la ficha no lo dice.",
    },
  ],
  "robot-aspirador-parquet": [
    {
      question: "¿Se puede fregar parquet con un robot aspirador?",
      answer:
        "Depende de tu suelo. Mira primero qué dice el fabricante del parquet sobre el agua y, si lo permite, usa el nivel de agua más bajo del robot.",
    },
    {
      question: "¿Por qué importa que la base seque la mopa?",
      answer:
        "Porque una mopa que se queda húmeda en la estación huele y, en la siguiente pasada, empieza más mojada sobre la madera.",
    },
  ],
};

export function relatedGuideForProduct(flags: {
  pet_hair: boolean;
  carpets: boolean;
  small_flat: boolean;
}): GuideSlug {
  if (flags.pet_hair) return "robot-aspirador-con-mascotas";
  if (flags.carpets) return "robot-aspirador-alfombras";
  if (flags.small_flat) return "robot-aspirador-piso-pequeno";
  return "como-elegir-robot-aspirador-gama-media";
}
