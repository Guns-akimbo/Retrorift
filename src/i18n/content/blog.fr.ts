import type { BlogContent } from "@/i18n/content/blog";

// French versions of the blog, keyed by post slug. "Retrorift" and product names stay as they are.
export const BLOG_FR: BlogContent = {
  ui: {
    titleLead: "Le",
    titleAccent: "Blog",
    intro: "Les beaux vêtements méritent qu’on en prenne soin.",
    heroAlt: "Un mannequin immobile pendant que deux personnes passent, floues, en mouvement",
    heroCaption:
      "Un peu d’attention change tout. Découvrez comment garder vos pièces préférées fraîches, agréables à porter et durables.",
    featuredAlt: "Un mannequin en débardeur marron et lunettes de soleil devant une boutique",
    readMore: "Lire la suite",
    backToBlog: "← Le Blog",
    nextArticles: "Lire notre prochain article",
    careGuideLink: "Lire le guide d’entretien",
  },
  posts: {
    "build-a-wardrobe-that-never-goes-out-of-style": {
      title: "L’art de construire une garde-robe qui ne se démode jamais",
      excerpt:
        "Construire sa garde-robe, ce n’est pas suivre chaque tendance ni remplir son placard sans fin. C’est trouver des vêtements qui vous donnent confiance, expriment votre personnalité et restent d’actualité bien après la fin de la saison.",
      imageAlt: "Un mannequin en débardeur marron et jogging blanc dans une rue de la ville",
      caption: "Un mannequin porte un jogging et un débardeur Retrorift.",
      body: [
        { type: "h2", text: "Les tendances passent. Le style personnel reste." },
        {
          type: "p",
          text: "Construire sa garde-robe, ce n’est pas suivre chaque tendance ni remplir son placard sans fin. C’est trouver des vêtements qui vous donnent confiance, expriment votre personnalité et restent d’actualité bien après la fin de la saison. À l’heure où la mode va plus vite que jamais, une garde-robe qui résiste au temps a quelque chose de rafraîchissant : des pièces que l’on porte encore et encore, que l’on accessoirise autrement et dans lesquelles on se sent toujours bien.",
        },
        {
          type: "p",
          text: "Alors, comment construire une garde-robe qui ne se démode jamais ? Tout commence par savoir ce qui vous va.",
        },
        { type: "h3", text: "1. Misez sur les essentiels" },
        {
          type: "p",
          text: "Toute belle garde-robe repose sur des basiques. Pensez à des t-shirts bien coupés, des sweat-shirts classiques, des hoodies polyvalents, des pantalons décontractés et un denim qui ne déçoit jamais. Ce sont les pièces qui simplifient le moment de s’habiller. Elles s’associent facilement, conviennent à de nombreuses occasions et vous laissent la liberté d’expérimenter avec votre style. Le secret n’est pas d’avoir plus de vêtements, mais d’avoir les bons.",
        },
        { type: "h3", text: "2. Choisissez le confort sans sacrifier le style" },
        {
          type: "p",
          text: "Être bien habillé ne doit pas vouloir dire être mal à l’aise. Les meilleures tenues trouvent l’équilibre entre une allure soignée et un confort total. Les coupes amples, les matières respirantes et les pièces faciles à porter méritent leur place. Que vous sortiez pour une journée tranquille ou que vous composiez un look décontracté pour le week-end, le confort doit toujours faire partie de l’équation.",
        },
        { type: "h3", text: "3. Trouvez votre style signature" },
        {
          type: "p",
          text: "Toutes les tendances ne méritent pas une place dans votre garde-robe. Expérimenter est amusant, mais connaître votre style vous aide à faire de meilleurs choix. Peut-être aimez-vous les coupes oversize, les tenues minimalistes, les graphismes audacieux ou un streetwear sans effort. Quelle que soit votre préférence, que votre garde-robe la reflète. Portez ce qui vous ressemble, pas seulement ce qui est à la mode.",
        },
        {
          type: "pair",
          images: [
            {
              src: "/images/pages/blog-desk.jpg",
              alt: "Une femme pensive à son bureau devant un ordinateur portable",
            },
            {
              src: "/images/pages/store-hero.jpg",
              alt: "Des portants de hoodies et de sweat-shirts dans la boutique",
            },
          ],
        },
        { type: "h3", text: "4. Maîtrisez l’art des associations" },
        {
          type: "p",
          text: "Une garde-robe polyvalente offre plus de tenues possibles sans exiger plus de vêtements. Associez votre t-shirt oversize préféré à un jean, superposez un sweat-shirt sur un haut basique ou portez un pantalon ample avec des sneakers pour un look sans effort. N’ayez pas peur de jouer avec les volumes, les textures et les accessoires. Ce sont parfois les associations les plus simples qui ont le plus d’impact.",
        },
        { type: "h3", text: "5. Privilégiez la qualité à la quantité" },
        {
          type: "p",
          text: "Une garde-robe qui dure se construit avec intention. Au lieu d’acheter sans cesse des pièces que vous ne porterez qu’une fois, soyez attentif à la matière, à la coupe, aux finitions et à la solidité. Choisissez des vêtements qui gardent leur forme, sont agréables sur la peau et supportent de nombreux passages. Quand vous achetez avec intention, chaque pièce a sa raison d’être.",
        },
        {
          type: "image",
          src: "/images/pages/blog-headphones.jpg",
          alt: "Un mannequin en hoodie marron, un casque autour du cou",
        },
        { type: "h2", text: "Misez sur des pièces polyvalentes" },
        {
          type: "p",
          text: "Une garde-robe bien pensée commence par des pièces qui offrent plus d’une façon de les porter. Choisissez des vêtements que l’on peut habiller ou décontracter, associer à différents accessoires et porter en de multiples occasions. Les vêtements polyvalents simplifient le quotidien, vous permettent de mieux rentabiliser vos achats et réduisent le besoin d’acheter sans cesse de nouvelles tenues. L’objectif : une garde-robe où chaque pièce a sa raison d’être et se porte de plusieurs façons.",
        },
      ],
    },
    "hoodie-or-sweatshirt": {
      title: "Hoodie ou sweat-shirt ? Comment choisir votre pièce",
      excerpt:
        "Les deux sont confortables et les deux ont du style. La différence se joue dans les détails : la façon dont vous le porterez, où vous allez et ce que vous voulez affirmer.",
      imageAlt: "Deux mannequins en hoodies marron et bleu marine assis contre un mur bicolore",
      body: [
        { type: "h2", text: "La réponse courte : ayez les deux." },
        {
          type: "p",
          text: "Un hoodie et un sweat-shirt remplissent la même fonction, mais ils ne disent pas la même chose. La capuche apporte une touche détendue et décontractée ; l’encolure nette du sweat-shirt donne une allure un peu plus soignée.",
        },
        { type: "h3", text: "Choisissez un hoodie quand…" },
        {
          type: "p",
          text: "Vous voulez un look facile et décontracté. Les hoodies se portent avec un jogging large, un pantalon cargo ou un jean, et se glissent sans peine sous une veste quand la soirée se rafraîchit.",
        },
        { type: "h3", text: "Choisissez un sweat-shirt quand…" },
        {
          type: "p",
          text: "Vous voulez une pièce que l’on peut habiller. Enfilez un sweat-shirt par-dessus une chemise à col, associez-le à un pantalon de tailleur, et il fera son effet au brunch, au bureau ou en soirée.",
        },
        { type: "h3", text: "Trouvez la bonne coupe" },
        {
          type: "p",
          text: "Nos pièces ont une coupe oversize. Pour une silhouette ample et décontractée, prenez votre taille habituelle ; pour une coupe plus près du corps, prenez une taille en dessous. Consultez le guide des tailles sur chaque fiche produit.",
        },
      ],
    },
    "ways-to-style-wide-leg-sweatpants": {
      title: "Cinq façons de porter le jogging large",
      excerpt:
        "Le jogging large ne sert pas qu’à rester chez soi. Avec le bon haut et les bonnes chaussures, il passe du dimanche cocooning au samedi soir.",
      imageAlt: "Deux mannequins en hauts blancs et joggings larges verts",
      body: [
        {
          type: "p",
          text: "Le jogging large est la pièce la plus polyvalente de votre garde-robe. Voici cinq façons dont nous portons le nôtre.",
        },
        { type: "h3", text: "1. Simple et net" },
        {
          type: "p",
          text: "Un t-shirt blanc uni et des sneakers blanches. Ça marche à tous les coups.",
        },
        { type: "h3", text: "2. Ensemble assorti" },
        {
          type: "p",
          text: "Portez le hoodie de la même couleur pour un look survêtement complet, pensé et jamais négligé.",
        },
        { type: "h3", text: "3. Crop top, taille haute" },
        {
          type: "p",
          text: "Un crop top ajusté équilibre le volume de la jambe et met la ceinture en valeur.",
        },
        { type: "h3", text: "4. Version habillée" },
        {
          type: "p",
          text: "Une chemise impeccable, une veste structurée et des mocassins. Tout l’intérêt est dans le contraste.",
        },
        { type: "h3", text: "5. Jeu de couleurs" },
        {
          type: "p",
          text: "Osez la couleur en bas : bleu roi, vert forêt ou violet, et gardez tout le reste neutre.",
        },
      ],
    },
    "a-care-routine-that-makes-clothes-last": {
      title: "Une routine d’entretien pour faire durer vos vêtements",
      excerpt:
        "La façon dont vous lavez, séchez et rangez vos vêtements décide de la durée pendant laquelle ils gardent leur couleur et leur forme. Quelques petites habitudes font une grande différence.",
      imageAlt: "Un sweat-shirt blanc sur un cintre, passé au défroisseur vapeur",
      body: [
        {
          type: "p",
          text: "Les beaux vêtements méritent qu’on en prenne soin. Ces habitudes gardent le molleton doux, les couleurs intenses et les imprimés nets plus longtemps.",
        },
        { type: "h3", text: "Lavez moins, lavez à froid" },
        {
          type: "p",
          text: "La plupart des pièces n’ont pas besoin d’être lavées après chaque port. Quand c’est nécessaire, un cycle à froid ou à basse température protège les couleurs et évite le rétrécissement.",
        },
        { type: "h3", text: "Toujours sur l’envers" },
        {
          type: "p",
          text: "Retourner les vêtements protège les imprimés et l’endroit du tissu des frottements dans le tambour.",
        },
        { type: "h3", text: "Oubliez le sèche-linge" },
        {
          type: "p",
          text: "La chaleur est l’ennemie de la forme. Faites sécher à plat ou sur un cintre, à l’abri du soleil direct pour éviter que les couleurs ne passent.",
        },
        {
          type: "p",
          text: "Envie du guide complet ? Notre page Entretien des produits détaille chaque étape.",
        },
      ],
    },
  },
};
