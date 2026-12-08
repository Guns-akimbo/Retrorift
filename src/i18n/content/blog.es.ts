import type { BlogContent } from "@/i18n/content/blog";

// Spanish versions of the blog, keyed by post slug. "Retrorift" and product names stay as they are.
export const BLOG_ES: BlogContent = {
  ui: {
    titleLead: "El",
    titleAccent: "Blog",
    intro: "La buena ropa merece buenos cuidados.",
    heroAlt:
      "Una modelo quieta mientras dos personas pasan a su lado, desenfocadas por el movimiento",
    heroCaption:
      "Un poco de cuidado llega muy lejos. Descubre cómo mantener tus prendas favoritas como nuevas, cómodas y duraderas.",
    featuredAlt: "Una modelo con camiseta sin mangas marrón y gafas de sol frente a una tienda",
    readMore: "Leer más",
    backToBlog: "← El Blog",
    nextArticles: "Lee nuestro próximo artículo",
    careGuideLink: "Lee la guía de cuidado de prendas",
  },
  posts: {
    "build-a-wardrobe-that-never-goes-out-of-style": {
      title: "El arte de crear un armario que nunca pasa de moda",
      excerpt:
        "Crear un armario no consiste en tener las últimas tendencias ni en llenarlo de prendas sin fin. Se trata de encontrar ropa que te haga sentir seguro, exprese tu personalidad y siga vigente mucho después de que cambie la temporada.",
      imageAlt:
        "Una modelo con camiseta sin mangas marrón y joggers blancos en una calle de la ciudad",
      caption: "Una modelo con joggers y camiseta sin mangas de Retrorift.",
      body: [
        { type: "h2", text: "Las tendencias van y vienen. El estilo personal es para siempre." },
        {
          type: "p",
          text: "Crear un armario no consiste en tener las últimas tendencias ni en llenarlo de prendas sin fin. Se trata de encontrar ropa que te haga sentir seguro, exprese tu personalidad y siga vigente mucho después de que cambie la temporada. En un mundo en el que la moda avanza más rápido que nunca, un armario que resiste el paso del tiempo resulta refrescante: prendas que puedes llevar una y otra vez, combinar de formas distintas y con las que siempre te sientes bien.",
        },
        {
          type: "p",
          text: "Entonces, ¿cómo se crea un armario que nunca pasa de moda? Todo empieza por saber qué te funciona.",
        },
        { type: "h3", text: "1. Invierte en lo esencial" },
        {
          type: "p",
          text: "Todo gran armario empieza por los básicos. Piensa en camisetas que sienten bien, sudaderas clásicas, sudaderas con capucha versátiles, pantalones relajados y un vaquero que nunca falla. Son las prendas que hacen más fácil vestirse. Se combinan sin esfuerzo, sirven para distintas ocasiones y te dejan margen para experimentar con tu estilo. El secreto no está en tener más ropa, sino en tener la adecuada.",
        },
        { type: "h3", text: "2. Elige comodidad sin renunciar al estilo" },
        {
          type: "p",
          text: "Verse bien no debería significar estar incómodo. Los mejores looks encuentran el equilibrio entre ir arreglado y sentirse completamente a gusto. Las siluetas holgadas, los tejidos transpirables y las prendas fáciles de llevar merecen su sitio. Tanto si sales para un día tranquilo como si preparas un look relajado de fin de semana, la comodidad siempre debe formar parte de la ecuación.",
        },
        { type: "h3", text: "3. Encuentra tu estilo propio" },
        {
          type: "p",
          text: "No todas las tendencias merecen un lugar en tu armario. Experimentar es divertido, pero conocer tu estilo te ayuda a tomar mejores decisiones. Quizá te encantan los cortes oversize, los looks minimalistas, los gráficos atrevidos o el streetwear sin esfuerzo. Sea cual sea tu preferencia, que tu armario la refleje. Ponte lo que va contigo, no solo lo que está de moda.",
        },
        {
          type: "pair",
          images: [
            {
              src: "/images/pages/blog-desk.jpg",
              alt: "Una mujer pensativa en su escritorio frente a un portátil",
            },
            {
              src: "/images/pages/store-hero.jpg",
              alt: "Percheros con sudaderas con y sin capucha dentro de la tienda",
            },
          ],
        },
        { type: "h3", text: "4. Domina el arte de combinar" },
        {
          type: "p",
          text: "Un armario versátil te da más looks posibles sin necesidad de más ropa. Combina tu camiseta oversize favorita con unos vaqueros, ponte una sudadera sobre un top básico o lleva pantalones holgados con zapatillas para un look sin esfuerzo. No tengas miedo de jugar con las proporciones, las texturas y los accesorios. A veces las combinaciones más sencillas son las que más dicen.",
        },
        { type: "h3", text: "5. Prioriza la calidad sobre la cantidad" },
        {
          type: "p",
          text: "Un armario que dura se construye con intención. En lugar de comprar sin parar prendas que solo te pondrás una vez, fíjate en el tejido, el corte, los acabados y la resistencia. Elige ropa que mantenga su forma, sea agradable al tacto y aguante muchos usos. Cuando compras con intención, cada prenda tiene un propósito.",
        },
        {
          type: "image",
          src: "/images/pages/blog-headphones.jpg",
          alt: "Una modelo con sudadera con capucha marrón y auriculares al cuello",
        },
        { type: "h2", text: "Invierte en prendas versátiles" },
        {
          type: "p",
          text: "Un armario bien pensado empieza por prendas que ofrecen más de una forma de llevarlas. Elige ropa que puedas arreglar o hacer más informal, combinar con distintos accesorios y llevar en muchas ocasiones. La ropa versátil hace más fácil vestirse, te ayuda a sacar más partido a tus compras y reduce la necesidad de comprar looks nuevos constantemente. El objetivo es un armario en el que cada prenda tenga un propósito y pueda llevarse de más de una forma.",
        },
      ],
    },
    "hoodie-or-sweatshirt": {
      title: "¿Sudadera con o sin capucha? Cómo elegir tu prenda",
      excerpt:
        "Las dos son cómodas y las dos quedan bien. La diferencia está en los detalles: cómo la vas a llevar, adónde vas y qué quieres transmitir.",
      imageAlt:
        "Dos modelos con sudaderas con capucha marrón y azul marino sentados frente a una pared de bloques de color",
      body: [
        { type: "h2", text: "La respuesta corta: ten las dos." },
        {
          type: "p",
          text: "Una sudadera con capucha y una sin capucha cumplen la misma función, pero transmiten cosas distintas. La capucha aporta un aire relajado e informal; el cuello limpio de la sudadera clásica se ve algo más pulido.",
        },
        { type: "h3", text: "Elige capucha cuando…" },
        {
          type: "p",
          text: "Buscas un look fácil y relajado. Las sudaderas con capucha van con pantalones de chándal anchos, cargo y vaqueros, y quedan bien bajo una chaqueta cuando refresca por la noche.",
        },
        { type: "h3", text: "Elige sudadera sin capucha cuando…" },
        {
          type: "p",
          text: "Quieres algo que puedas arreglar. Ponte una sudadera sobre una camisa con cuello, combínala con un pantalón de vestir y quedará perfecta en un brunch, en la oficina o en una noche de fiesta.",
        },
        { type: "h3", text: "Acierta con la talla" },
        {
          type: "p",
          text: "Nuestras prendas tienen un corte oversize. Para una silueta amplia y holgada, elige tu talla habitual; para un ajuste más ceñido, pide una talla menos. Consulta la guía de tallas en cada ficha de producto.",
        },
      ],
    },
    "ways-to-style-wide-leg-sweatpants": {
      title: "Cinco formas de llevar pantalones de chándal anchos",
      excerpt:
        "Los pantalones de chándal anchos no son solo para quedarse en casa. Con el top y el calzado adecuados, pasan del domingo de descanso al sábado por la noche.",
      imageAlt: "Dos modelos con tops blancos y pantalones de chándal anchos verdes",
      body: [
        {
          type: "p",
          text: "El pantalón de chándal ancho es la prenda más versátil de tu armario. Estas son cinco formas en las que llevamos el nuestro.",
        },
        { type: "h3", text: "1. Limpio y sencillo" },
        {
          type: "p",
          text: "Una camiseta blanca lisa y zapatillas blancas. Funciona siempre.",
        },
        { type: "h3", text: "2. Conjunto a juego" },
        {
          type: "p",
          text: "Ponte la sudadera con capucha del mismo color para un look de chándal completo que se ve pensado, no descuidado.",
        },
        { type: "h3", text: "3. Crop top y tiro alto" },
        {
          type: "p",
          text: "Un crop top ajustado equilibra el volumen de la pierna y deja ver la cinturilla.",
        },
        { type: "h3", text: "4. Versión arreglada" },
        {
          type: "p",
          text: "Una camisa impecable, una chaqueta estructurada y mocasines. El contraste es la clave.",
        },
        { type: "h3", text: "5. Juego de color" },
        {
          type: "p",
          text: "Atrévete con el color abajo: azul real, verde bosque o morado, y mantén todo lo demás en tonos neutros.",
        },
      ],
    },
    "a-care-routine-that-makes-clothes-last": {
      title: "Una rutina de cuidado para que tu ropa dure",
      excerpt:
        "Cómo lavas, secas y guardas tu ropa decide cuánto tiempo conserva su color y su forma. Unos pequeños hábitos marcan una gran diferencia.",
      imageAlt: "Una sudadera blanca en una percha planchada con vapor",
      body: [
        {
          type: "p",
          text: "La buena ropa merece buenos cuidados. Estos hábitos mantienen la felpa suave, los colores intensos y los estampados nítidos durante más tiempo.",
        },
        { type: "h3", text: "Lava menos, lava en frío" },
        {
          type: "p",
          text: "La mayoría de las prendas no necesitan lavarse después de cada uso. Cuando sí, un programa en frío o a baja temperatura protege el color y evita que encojan.",
        },
        { type: "h3", text: "Siempre del revés" },
        {
          type: "p",
          text: "Dar la vuelta a las prendas protege los estampados y la cara exterior del tejido del roce en el tambor.",
        },
        { type: "h3", text: "Olvídate de la secadora" },
        {
          type: "p",
          text: "El calor es el enemigo de la forma. Seca en plano o en una percha, lejos del sol directo para que los colores no se apaguen.",
        },
        {
          type: "p",
          text: "¿Quieres la guía completa? Nuestra página de Cuidado de prendas explica cada paso.",
        },
      ],
    },
  },
};
