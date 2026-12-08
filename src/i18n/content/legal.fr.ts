import { h, nest, p, slot, sub, ul, type DocBlock } from "@/components/pages/legal-document";
import { POLICY, STORE } from "@/data/site";

// French versions of the Retrorift policies in src/data/legal.ts. Same block structure, so the
// two stay easy to compare line by line. Numbers and contact details come from site.ts.

const returnPeriod = `${POLICY.returnWindowDays} jours`;

export const RETURNS_DOC_FR: DocBlock[] = [
  ul(
    "Chez Retrorift, nous voulons que chaque achat vous donne confiance et satisfaction. Nous savons qu'un article peut parfois ne pas répondre à vos attentes, qu'une mauvaise taille peut être choisie ou qu'un problème peut survenir avec votre commande.",
    "La présente Politique de retours et d'échanges explique dans quelles conditions vous pouvez demander un retour, un échange ou un remboursement lorsque vous achetez chez Retrorift.",
    "En passant commande, vous reconnaissez avoir pris connaissance de cette politique, sous réserve des droits que vous confère la législation applicable en matière de protection des consommateurs.",
  ),
  h("1. Conditions de retour"),
  ul(
    nest(
      "Vous pouvez demander un retour lorsqu'un article :",
      "Arrive endommagé ou défectueux.",
      "Est différent du produit commandé.",
      "Ne correspond pas à sa description ou aux caractéristiques convenues.",
      "Ne convient pas à un usage particulier signalé à Retrorift, lorsque les droits applicables en matière de protection des consommateurs prévoient une solution.",
      "Remplit d'autres conditions de retour prévues par la loi applicable.",
    ),
    `Pour les retours admissibles en cas de changement d'avis, la demande doit être envoyée dans un délai de **${returnPeriod}** suivant la réception de la commande.`,
    nest(
      "En règle générale, les articles retournés doivent :",
      "Être non utilisés, non portés et non lavés.",
      "Être dans leur état d'origine.",
      "Porter toutes leurs étiquettes d'origine.",
      "Être retournés dans leur emballage d'origine, le cas échéant.",
      "Être accompagnés d'une preuve d'achat ou d'une confirmation de commande.",
    ),
    "Les articles portés, lavés, modifiés, endommagés par l'usage du client ou retournés dans un état inadapté peuvent ne pas être admissibles à un retour pour changement d'avis.",
    "Ces conditions ne limitent aucun des droits dont vous disposez lorsqu'un article est défectueux, dangereux ou ouvre droit à une autre solution prévue par la loi.",
  ),
  h("2. Articles exclus des retours pour changement d'avis"),
  ul(
    "Pour des raisons d'hygiène, de sécurité et d'état des produits, certains articles peuvent ne pas être admissibles à un retour pour changement d'avis une fois ouverts, portés ou utilisés.",
    nest(
      "Il peut s'agir notamment :",
      "Des sous-vêtements et de la lingerie.",
      "Des articles indiqués comme vente finale ou non retournables, lorsque la loi le permet.",
      "Des produits personnalisés.",
      "Des articles endommagés ou modifiés après la livraison du fait de l'usage du client.",
    ),
    "Cette exclusion ne s'applique pas lorsqu'un produit est défectueux ou lorsqu'un retour, un remplacement ou un remboursement est exigé par la législation applicable en matière de protection des consommateurs.",
  ),
  h("3. Politique d'échange"),
  ul(
    "Si un article ne vous va pas comme prévu ou si vous préférez une autre taille ou une autre couleur disponible, vous pouvez demander un échange, sous réserve de disponibilité et des conditions de retour applicables.",
    nest(
      "Pour bénéficier d'un échange :",
      "L'article doit remplir les conditions de retour applicables.",
      `La demande d'échange doit être envoyée dans un délai de ${returnPeriod}.`,
      "L'article de remplacement demandé doit être disponible.",
      "L'article d'origine doit être retourné dans un état admissible.",
    ),
    "Si la taille, la couleur ou l'article de remplacement souhaité n'est pas disponible, nous vous contacterons pour envisager d'autres solutions.",
    "Toute différence de prix entre l'article d'origine et son remplacement vous sera communiquée avant la finalisation de l'échange.",
  ),
  h("4. Articles endommagés, défectueux ou erronés"),
  ul(
    "Nous veillons à ce que chaque commande soit correctement vérifiée avant son expédition.",
    "Toutefois, si vous recevez un article endommagé, défectueux ou différent de celui que vous avez commandé, veuillez nous contacter dès que raisonnablement possible.",
    nest(
      "Lorsque vous nous adressez votre réclamation, merci d'indiquer :",
      "Votre numéro de commande ou votre preuve d'achat.",
      "Une description claire du problème.",
      "Des photos ou des vidéos de l'article concerné, si possible.",
    ),
    "Notre équipe examinera votre réclamation et vous indiquera la solution appropriée.",
    "Selon les circonstances et la législation applicable en matière de protection des consommateurs, cette solution peut prendre la forme d'un remplacement, d'un échange, d'une réparation ou d'un remboursement.",
    "Lorsqu'un retour est nécessaire en raison d'une erreur de notre part ou d'un défaut avéré du produit, Retrorift prend en charge les frais de retour raisonnables, conformément à la loi applicable.",
  ),
  h("5. Comment demander un retour ou un échange"),
  ul(
    "Pour lancer un retour ou un échange, suivez ces étapes :",
    "**Étape 1 : Contactez-nous**",
    `Envoyez votre demande de retour ou d'échange à ${STORE.email} ou via le formulaire « Faire un retour » ci-dessous.`,
    "**Étape 2 : Indiquez les détails de votre commande**",
    "Précisez votre numéro de commande, l'article que vous souhaitez retourner ou échanger et le motif de votre demande.",
    "**Étape 3 : Attendez notre confirmation**",
    "Notre équipe examinera votre demande et vous indiquera comment procéder, y compris l'adresse de retour ou les modalités de livraison appropriées.",
    "**Étape 4 : Renvoyez l'article**",
    "Emballez soigneusement l'article et envoyez-le selon les modalités de retour validées par notre équipe.",
    "**Étape 5 : Contrôle et résolution**",
    "Dès réception de l'article retourné, nous l'examinerons si nécessaire et vous communiquerons la suite donnée à votre demande.",
  ),
  slot("faq"),
  slot("make-return"),
  h("6. Politique de remboursement"),
  ul(
    nest(
      "Un remboursement peut être accordé lorsque :",
      "Un retour admissible a été approuvé.",
      "Un produit est défectueux ou endommagé et le remboursement est la solution appropriée.",
      "Un article erroné a été livré et un remboursement a été convenu ou est exigé par la loi.",
      "Une commande est annulée ou ne peut pas être honorée dans des circonstances donnant droit à un remboursement.",
      "Un remboursement est par ailleurs exigé par la loi applicable.",
    ),
    "Les remboursements approuvés sont en principe effectués via le moyen de paiement d'origine ou un autre moyen convenu d'un commun accord.",
    "Le délai d'apparition du remboursement sur votre compte peut dépendre de votre prestataire de paiement ou de votre établissement financier.",
    "Veuillez noter que les frais de livraison peuvent ne pas être remboursés en cas de retour pour changement d'avis, sauf si la loi applicable l'exige ou si ces frais résultent d'une erreur imputable à Retrorift.",
  ),
];

export const TERMS_DOC_FR: DocBlock[] = [
  p(
    "Les présentes Conditions d'utilisation (les « Conditions ») régissent votre accès et votre utilisation du site web, de la boutique en ligne, des produits et des services associés de Retrorift. En visitant notre site, en créant un compte, en passant commande ou en interagissant de toute autre manière avec Retrorift, vous acceptez d'être lié par ces Conditions.",
  ),
  p(
    "Si vous n'acceptez pas ces Conditions, veuillez ne pas utiliser notre site web ni nos services.",
  ),
  h("1. Utilisation de Retrorift"),
  p(
    "Retrorift est une marque de mode qui propose des vêtements, des accessoires et d'autres produits de mode via ses canaux de vente en ligne et autres.",
  ),
  p(
    "Vous ne pouvez utiliser notre site web et nos services que dans le respect de ces Conditions et des lois applicables.",
  ),
  p(
    "Vous êtes responsable de l'exactitude des informations que vous fournissez lorsque vous utilisez notre site, créez un compte ou passez commande. Vous devez également veiller à ce que votre utilisation de nos services ne porte pas atteinte aux droits d'autrui et ne perturbe pas le fonctionnement de notre activité.",
  ),
  h("2. Comptes clients"),
  p("Certaines fonctionnalités de notre site peuvent nécessiter la création d'un compte client."),
  p(
    "En créant un compte, vous vous engagez à fournir des informations exactes et à jour et à préserver la confidentialité de vos identifiants de connexion.",
  ),
  p(
    "Vous êtes responsable des activités effectuées via votre compte et devez nous prévenir rapidement si vous soupçonnez un accès non autorisé ou une utilisation abusive.",
  ),
  p("Vous ne devez pas :"),
  ul(
    "Créer un compte à partir d'informations fausses ou trompeuses.",
    "Usurper l'identité d'une autre personne ou présenter de façon inexacte votre identité.",
    "Tenter d'accéder sans autorisation au compte d'un autre client.",
    "Partager vos identifiants d'une manière qui compromet la sécurité de votre compte.",
    "Utiliser notre site à des fins frauduleuses, illicites ou non autorisées.",
    "Porter atteinte à la sécurité ou au fonctionnement de notre site.",
  ),
  p(
    "Nous nous réservons le droit de suspendre ou de restreindre les comptes qui enfreignent ces Conditions.",
  ),
  h("3. Produits et informations sur les produits"),
  p(
    "Nous faisons des efforts raisonnables pour que les descriptions, images, couleurs, tailles, prix et autres informations sur les produits affichés sur notre site soient exacts.",
  ),
  p(
    "Toutefois, les couleurs et l'apparence réelles des produits peuvent légèrement varier selon les réglages de l'écran, l'éclairage, la photographie et l'affichage de l'appareil.",
  ),
  p(
    "Les images des produits sont fournies à titre indicatif et peuvent ne pas refléter chaque détail mineur de l'article réel.",
  ),
  p(
    "Nous nous réservons le droit de corriger les descriptions, de mettre à jour les informations, de modifier notre offre ou de cesser de proposer des produits à tout moment et sans préavis.",
  ),
  h("4. Commandes et achats"),
  p(
    "Lorsque vous passez commande chez Retrorift, vous formulez une demande d'achat des produits sélectionnés aux prix affichés lors du paiement.",
  ),
  p(
    "Une commande est considérée comme acceptée dès que le paiement a été confirmé et que nous vous avons envoyé une confirmation de commande, sous réserve des droits d'annulation ou de remboursement applicables.",
  ),
  p(
    "Nous nous réservons le droit de refuser, d'annuler ou de limiter des commandes si nécessaire, notamment en cas de soupçon de fraude, d'erreur de prix, d'indisponibilité d'un produit ou d'autres circonstances exceptionnelles.",
  ),
  p(
    "Si nous annulons une commande après réception du paiement, nous prendrons des mesures raisonnables pour organiser un remboursement via le moyen de paiement concerné.",
  ),
  p("Il vous appartient de vérifier les détails de votre commande avant de finaliser votre achat."),
  h("5. Prix et paiements"),
  p("Tous les prix des produits sont affichés sur notre site dans la devise applicable."),
  p(
    "Les prix peuvent évoluer de temps à autre. Toutefois, une modification de prix n'affecte normalement pas les commandes déjà confirmées.",
  ),
  p("Le paiement doit être effectué avec l'un des moyens de paiement proposés lors du paiement."),
  p(
    "Les paiements peuvent être traités par des prestataires de paiement tiers, et vos transactions peuvent être soumises à leurs propres conditions générales.",
  ),
  p(
    "Retrorift n'est pas responsable des échecs de paiement imputables à des prestataires tiers, mais nous ferons des efforts raisonnables pour vous aider en cas de question liée à un paiement.",
  ),
  p(
    "Les frais de livraison, frais supplémentaires ou taxes applicables vous seront indiqués lors du paiement, le cas échéant.",
  ),
  h("6. Expédition et livraison"),
  p(
    "Nous nous efforçons de traiter et de livrer les commandes dans les délais estimés indiqués lors du paiement ou dans nos messages de confirmation de commande.",
  ),
  p(
    "Les délais de livraison peuvent varier selon votre localisation, la disponibilité des produits, l'organisation logistique, les jours fériés et d'autres circonstances indépendantes de notre volonté.",
  ),
  p("Il vous appartient de fournir des informations de livraison exactes lors de votre commande."),
  p(
    "Retrorift n'est pas responsable des retards ou des échecs de livraison dus à une adresse incorrecte ou incomplète fournie par le client, mais nous ferons des efforts raisonnables pour aider à résoudre ces situations.",
  ),
  p(
    "Une fois la commande remise au transporteur désigné, la livraison peut être soumise aux procédures et conditions opérationnelles de celui-ci.",
  ),
  h("7. Retours, échanges et remboursements"),
  p(
    "Nous voulons que vous soyez satisfait de votre achat. Toutefois, les retours, échanges et remboursements sont soumis à la politique de retours et d'échanges de Retrorift en vigueur.",
  ),
  p(
    "L'admissibilité peut dépendre de l'état du produit, du temps écoulé depuis la livraison, du motif de la demande et des autres conditions indiquées dans notre politique.",
  ),
  p(
    "Les produits peuvent être exclus des retours ou échanges s'ils ont été portés, lavés, endommagés, modifiés ou utilisés au-delà de ce qui est raisonnablement nécessaire pour les examiner, sauf disposition contraire de la législation applicable en matière de protection des consommateurs.",
  ),
  p(
    "Une preuve d'achat et les informations utiles peuvent vous être demandées lors d'une demande de retour ou d'échange.",
  ),
  p(
    "Les remboursements approuvés sont en principe effectués via le moyen de paiement d'origine ou un autre moyen convenu.",
  ),
  p(
    "Rien dans ces Conditions ne limite les droits des consommateurs qui ne peuvent légalement être exclus ou restreints.",
  ),
  h("8. Disponibilité des produits et stock"),
  p(
    "Tous les produits affichés sur notre site sont proposés dans la limite des stocks disponibles.",
  ),
  p(
    "Nous faisons des efforts raisonnables pour tenir des informations de stock exactes, mais des écarts ponctuels peuvent survenir.",
  ),
  p(
    "Si un produit devient indisponible après votre commande, nous pourrons vous contacter pour vous proposer d'autres articles, de nouvelles modalités de livraison ou un remboursement, selon le cas.",
  ),
  p(
    "Nous nous réservons le droit de limiter les quantités, de cesser de proposer des produits ou de modifier nos collections sans préavis.",
  ),
  h("9. Précommandes et éditions spéciales"),
  p(
    "Retrorift peut ponctuellement proposer des produits en précommande, en édition limitée ou selon d'autres modalités d'achat particulières.",
  ),
  p(
    "Lorsqu'un produit est proposé en précommande, le délai estimé de production, de disponibilité ou de livraison est indiqué avant l'achat, le cas échéant.",
  ),
  p(
    "En passant une précommande, vous reconnaissez que son exécution peut prendre plus de temps que celle d'une commande portant sur des produits en stock.",
  ),
  p(
    "Nous ferons des efforts raisonnables pour vous informer de tout changement important affectant l'exécution d'une précommande.",
  ),
  p(
    "Si nous ne pouvons pas honorer une précommande confirmée, nous contacterons les clients concernés et proposerons une solution appropriée, y compris un remboursement le cas échéant.",
  ),
  h("10. Responsabilités du client et utilisation acceptable"),
  p("En utilisant le site et les services de Retrorift, vous vous engagez à ne pas :"),
  ul(
    "Utiliser le site à des fins illicites ou frauduleuses.",
    "Fournir des informations fausses, trompeuses ou non autorisées.",
    "Tenter d'accéder sans autorisation à nos systèmes ou aux comptes clients.",
    "Mettre en ligne des logiciels malveillants ou du code nuisible.",
    "Perturber le fonctionnement, la sécurité ou les performances du site.",
    "Copier, reproduire ou diffuser le contenu du site sans autorisation.",
    "Utiliser des outils automatisés pour extraire des données du site ou des informations sur les produits sans autorisation.",
    "Mener des activités qui portent atteinte à notre propriété intellectuelle ou aux droits d'autrui.",
  ),
  p(
    "Nous nous réservons le droit de restreindre l'accès, de suspendre des comptes ou de prendre toute autre mesure appropriée en cas de non-respect de ces règles.",
  ),
  h("11. Promotions, réductions et offres spéciales"),
  p(
    "Retrorift peut proposer de temps à autre des campagnes promotionnelles, des codes de réduction, des offres à durée limitée ou des prix spéciaux.",
  ),
  p(
    "Les offres promotionnelles peuvent être soumises à des conditions particulières, notamment des périodes de validité, des exclusions de produits, un montant minimum d'achat et des limites d'utilisation.",
  ),
  p(
    "Sauf mention contraire expresse, les réductions promotionnelles ne sont pas cumulables avec d'autres offres et ne peuvent pas être échangées contre de l'argent.",
  ),
  p(
    "Nous nous réservons le droit de modifier, suspendre ou retirer des offres promotionnelles si nécessaire, sous réserve des lois applicables et des engagements déjà pris envers les clients.",
  ),
  h("12. Propriété intellectuelle"),
  p(
    "Toute la propriété intellectuelle liée à Retrorift, y compris son nom, son logo, son identité de marque, la conception de son site, les photographies de produits, les graphismes, les textes, les créations et les autres contenus originaux, appartient à Retrorift ou à ses concédants de licence respectifs.",
  ),
  p(
    "Vous pouvez consulter et utiliser ces contenus à des fins personnelles et non commerciales, dans le cadre de vos achats ou de vos échanges avec notre marque.",
  ),
  p(
    "Vous ne devez pas copier, reproduire, modifier, diffuser, publier, vendre ou exploiter commercialement notre propriété intellectuelle sans autorisation écrite préalable.",
  ),
  p("Rien dans ces Conditions ne vous transfère la propriété intellectuelle de Retrorift."),
  h("13. Avis des utilisateurs et contenus soumis"),
  p(
    "Si notre site vous permet de publier des avis, commentaires, photos, témoignages ou autres contenus, vous restez responsable des contenus que vous fournissez.",
  ),
  p(
    "En soumettant un contenu, vous confirmez disposer des droits et autorisations nécessaires pour le partager.",
  ),
  p(
    "Vous vous engagez à ne pas soumettre de contenu illicite, trompeur, injurieux, diffamatoire, discriminatoire, contrefaisant ou autrement inapproprié.",
  ),
  p(
    "Lorsque vous soumettez un contenu destiné à être publié sur notre site ou nos plateformes officielles, vous accordez à Retrorift un droit non exclusif et gratuit d'afficher et d'utiliser ce contenu dans le cadre de la fonctionnalité ou de l'objectif pour lequel il a été soumis, sous réserve de la loi applicable et de tout consentement supplémentaire requis.",
  ),
  p(
    "Nous nous réservons le droit de supprimer tout contenu qui enfreint ces Conditions ou les lois applicables.",
  ),
  h("14. Services et liens tiers"),
  p(
    "Notre site peut contenir des liens vers des sites tiers, des plateformes de paiement, des services de livraison, des réseaux sociaux ou d'autres services externes.",
  ),
  p(
    "Ces services sont exploités de manière indépendante et peuvent avoir leurs propres conditions générales et politiques de confidentialité.",
  ),
  p(
    "Retrorift ne contrôle pas le contenu, la disponibilité, la sécurité ou les pratiques des services tiers et n'en assume pas la responsabilité.",
  ),
  p(
    "Vos interactions avec ces services sont soumises à leurs conditions et politiques respectives.",
  ),
  p("Nous ferons des efforts raisonnables pour répondre à vos demandes dans un délai approprié."),
];

export const PRIVACY_DOC_FR: DocBlock[] = [
  p(
    "Chez Retrorift, nous attachons de l'importance à votre vie privée et nous nous engageons à protéger les informations personnelles que vous nous confiez. Que vous parcouriez nos collections, passiez commande, créiez un compte ou échangiez avec notre marque, nous voulons que vous ayez l'assurance que vos informations sont traitées de manière responsable.",
  ),
  p(
    "La présente Politique de confidentialité explique quelles informations nous collectons, comment nous les utilisons et les protégeons, dans quels cas nous pouvons les partager et quels choix s'offrent à vous lorsque vous utilisez notre site et nos services.",
  ),
  h("1. Informations que nous collectons"),
  p(
    "Selon la manière dont vous interagissez avec Retrorift, nous pouvons collecter les catégories d'informations suivantes :",
  ),
  sub("Informations personnelles et de compte"),
  p(
    "Lorsque vous créez un compte, passez commande ou vous abonnez à nos actualités, nous pouvons collecter des informations telles que vos nom et prénom, votre adresse e-mail, votre numéro de téléphone, vos identifiants de connexion et toute autre information que vous choisissez de fournir.",
  ),
  sub("Informations de commande et d'achat"),
  p(
    "Lorsque vous achetez des produits Retrorift, nous pouvons collecter des informations relatives à vos transactions, notamment les articles achetés, le numéro de commande, l'historique des commandes, la date d'achat, les tailles, couleurs et quantités choisies ainsi que vos préférences de commande.",
  ),
  sub("Informations d'expédition et de livraison"),
  p(
    "Pour traiter et livrer vos commandes, nous pouvons collecter votre adresse de livraison, votre adresse de facturation, votre numéro de téléphone et toute autre information nécessaire à l'exécution de votre achat.",
  ),
  sub("Informations de paiement"),
  p(
    "Lors d'un achat, les informations de paiement sont traitées par nos prestataires de paiement tiers. Nous pouvons recevoir des références de transaction, des confirmations de paiement et des informations associées, mais nous n'avons pas besoin de conserver nous-mêmes l'intégralité des données de votre carte de paiement.",
  ),
  sub("Informations de navigation et d'utilisation"),
  p(
    "Nous pouvons collecter des informations techniques sur la façon dont vous utilisez notre site, notamment les pages visitées, les produits consultés, les recherches effectuées, l'activité de navigation, le type d'appareil, les informations sur le navigateur, l'adresse IP et d'autres données d'utilisation.",
  ),
  sub("Informations de communication et de service client"),
  p(
    "Lorsque vous nous contactez par e-mail, via les réseaux sociaux, notre site ou d'autres canaux, nous pouvons collecter votre nom, vos coordonnées, vos messages, vos demandes, vos commentaires et toute autre information que vous fournissez lors de l'échange.",
  ),
  h("2. Comment nous utilisons vos informations"),
  p("Nous utilisons les informations collectées pour :"),
  ul(
    "Créer et gérer les comptes clients.",
    "Traiter, confirmer et exécuter les commandes.",
    "Organiser l'expédition, la livraison et le suivi des commandes.",
    "Traiter les paiements, les remboursements et les échanges.",
    "Assurer le service client et répondre aux demandes.",
    "Envoyer les confirmations de commande, les informations de livraison et les autres communications liées aux transactions.",
    "Partager des offres promotionnelles, des lancements de produits, des collections et des actualités de la marque lorsque cela est autorisé.",
    "Comprendre les préférences de nos clients et améliorer nos produits et l'expérience d'achat.",
    "Surveiller les performances du site et améliorer ses fonctionnalités.",
    "Détecter et prévenir les transactions frauduleuses, les menaces de sécurité et les activités non autorisées.",
    "Respecter nos obligations légales et réglementaires applicables.",
  ),
  p("Nous ne vendons pas vos informations personnelles à des tiers."),
  h("3. Commandes, achats et informations client"),
  p(
    "Lorsque vous passez commande chez Retrorift, les informations que vous fournissez servent à traiter votre achat et à assurer sa bonne livraison.",
  ),
  p(
    "Les informations de votre commande peuvent inclure les produits choisis, les tailles, les couleurs, les quantités, le statut du paiement et les informations de livraison.",
  ),
  p(
    "Nous pouvons utiliser ces informations pour gérer l'exécution des commandes, traiter les retours ou échanges, résoudre les problèmes liés aux achats et vous apporter l'assistance nécessaire.",
  ),
  p(
    "Il vous appartient de vous assurer que les informations saisies lors du paiement sont exactes et à jour.",
  ),
  h("4. Comment nous partageons vos informations"),
  p(
    "Nous pouvons partager vos informations avec des prestataires tiers de confiance lorsque cela est nécessaire au fonctionnement de notre activité et à la fourniture de nos services.",
  ),
  p("Il peut s'agir notamment :"),
  ul(
    "Des prestataires de paiement qui facilitent les transactions.",
    "Des sociétés de livraison et de logistique chargées d'expédier les commandes.",
    "Des prestataires d'hébergement et de maintenance du site.",
    "Des prestataires de services d'e-mail et de communication.",
    "Des prestataires d'analyse et de marketing.",
    "Des prestataires de sécurité et de prévention de la fraude.",
  ),
  p(
    "Nous pouvons également communiquer des informations personnelles aux autorités publiques, aux organismes de réglementation ou à d'autres parties concernées lorsque la loi l'exige ou lorsque cela est nécessaire pour protéger nos droits.",
  ),
  p(
    "Nous attendons des prestataires tiers qui traitent des informations pour notre compte qu'ils les utilisent uniquement à des fins autorisées et qu'ils appliquent des mesures de protection appropriées.",
  ),
  h("5. Cookies et technologies similaires"),
  p(
    "Retrorift peut utiliser des cookies et des technologies similaires pour améliorer votre expérience de navigation et d'achat.",
  ),
  p("Ces technologies peuvent nous aider à :"),
  ul(
    "Mémoriser vos préférences et votre activité d'achat.",
    "Maintenir vos sessions de compte actives.",
    "Comprendre comment les visiteurs utilisent notre site.",
    "Améliorer les fonctionnalités et les performances du site.",
    "Proposer des recommandations de produits et des contenus marketing pertinents.",
  ),
  p(
    "Vous pouvez gérer ou désactiver certains cookies dans les paramètres de votre navigateur. Toutefois, la désactivation de certains cookies peut affecter le fonctionnement de certaines fonctionnalités du site.",
  ),
  h("6. Communications marketing et promotionnelles"),
  p(
    "Nous pouvons utiliser vos coordonnées pour vous informer de nos nouvelles collections, sorties de produits, offres spéciales, promotions et autres actualités de la marque.",
  ),
  p(
    "Lorsque cela est requis, nous obtiendrons votre consentement avant de vous envoyer des communications promotionnelles.",
  ),
  p(
    "Vous pouvez à tout moment vous désabonner de nos e-mails marketing en utilisant le lien de désinscription présent dans nos messages ou en nous contactant directement.",
  ),
  p(
    "Veuillez noter que le fait de vous désabonner des communications promotionnelles ne nous empêche pas de vous envoyer les messages essentiels relatifs à vos commandes, paiements, livraisons ou à votre compte.",
  ),
  h("7. Conservation des données"),
  p(
    "Nous conservons les informations personnelles uniquement pendant la durée raisonnablement nécessaire aux finalités décrites dans la présente Politique de confidentialité.",
  ),
  p("Il peut notamment s'agir de conserver des informations pour :"),
  ul(
    "Tenir les dossiers clients et les historiques de transactions.",
    "Finaliser les commandes et livraisons en cours.",
    "Traiter les retours, remboursements et échanges.",
    "Répondre aux demandes et aux litiges des clients.",
    "Satisfaire aux exigences légales, comptables et réglementaires.",
    "Prévenir la fraude et protéger notre activité.",
  ),
  p(
    "Lorsque des informations personnelles ne sont plus nécessaires, nous prenons des mesures raisonnables pour les supprimer ou les détruire de manière sécurisée, sous réserve des obligations légales de conservation applicables.",
  ),
  h("8. Vos choix et vos droits en matière de confidentialité"),
  p(
    "Selon votre lieu de résidence et la législation applicable en matière de protection des données, vous pouvez disposer de certains droits sur vos informations personnelles, notamment le droit de :",
  ),
  ul(
    "Demander l'accès aux informations personnelles que nous détenons à votre sujet.",
    "Demander la rectification d'informations inexactes ou incomplètes.",
    "Demander la suppression de vos informations personnelles.",
    "Vous opposer à certains types de traitement de données ou en demander la limitation.",
    "Retirer votre consentement lorsque le traitement repose sur celui-ci.",
    "Demander une copie de certaines informations personnelles.",
    "Vous désabonner des communications promotionnelles.",
  ),
  p(
    "Pour exercer l'un de ces droits, vous pouvez nous contacter à l'aide des coordonnées indiquées dans la section « Nous contacter » de la présente politique.",
  ),
  p("Nous pouvons être amenés à vérifier votre identité avant de traiter certaines demandes."),
  h("9. Protection de la vie privée des enfants"),
  p(
    "Le site et les services de Retrorift s'adressent à un public général et ne sont pas spécifiquement destinés aux enfants.",
  ),
  p(
    "Nous ne collectons pas sciemment d'informations personnelles auprès d'enfants lorsque cette collecte est interdite par la loi applicable.",
  ),
  p(
    "Si nous apprenons que nous avons collecté des informations personnelles auprès d'un enfant sans le consentement ou la base légale requis, nous prendrons des mesures raisonnables pour remédier à la situation, y compris en supprimant ces informations le cas échéant.",
  ),
  h("10. Sécurité des données"),
  p(
    "Nous prenons des mesures techniques et organisationnelles raisonnables pour protéger les informations personnelles qui nous sont confiées contre tout accès non autorisé, perte, utilisation abusive, altération ou divulgation.",
  ),
  p(
    "Ces mesures peuvent inclure des connexions sécurisées au site, un accès restreint aux informations personnelles et le recours à des prestataires tiers de confiance.",
  ),
  p(
    "Toutefois, aucune méthode de transmission ou de stockage d'informations en ligne ne peut garantir une sécurité absolue. Bien que nous nous efforcions de protéger vos informations, nous ne pouvons pas garantir l'élimination de tout risque de sécurité.",
  ),
  h("Nous contacter"),
  p(`**E-mail :** ${STORE.email}`),
  p(`**Adresse :** ${STORE.addressLines.join(" ")}`),
  ...(STORE.website ? [p(`**Site web :** ${STORE.website}`)] : []),
  p(
    "Nous ferons des efforts raisonnables pour répondre aux demandes relatives à la confidentialité dans un délai approprié.",
  ),
];
