import { h, nest, p, slot, sub, ul, type DocBlock } from "@/components/pages/legal-document";
import { POLICY, STORE } from "@/data/site";

// Spanish versions of the legal documents in src/data/legal.ts. Same block structure, same
// values from site.ts. Keep the two in step when the English text changes.

const returnPeriod = `${POLICY.returnWindowDays} días`;

export const RETURNS_DOC_ES: DocBlock[] = [
  ul(
    "En Retrorift queremos que te sientas seguro y satisfecho con cada compra. Entendemos que a veces un artículo no cumple tus expectativas, se elige una talla equivocada o surge algún problema con tu pedido.",
    "Esta Política de Devoluciones y Cambios explica las condiciones en las que puedes solicitar una devolución, un cambio o un reembolso al comprar en Retrorift.",
    "Al realizar un pedido con nosotros, aceptas esta política, sin perjuicio de los derechos que te otorgue la legislación de protección al consumidor aplicable.",
  ),
  h("1. Requisitos para las devoluciones"),
  ul(
    nest(
      "Puedes solicitar una devolución cuando un artículo:",
      "Llega dañado o defectuoso.",
      "Es distinto del producto que pediste.",
      "No coincide con su descripción o con las especificaciones acordadas.",
      "No es adecuado para un uso concreto que comunicaste a Retrorift, cuando la legislación de protección al consumidor aplicable prevea una solución.",
      "Cumple otras condiciones de devolución previstas por la ley aplicable.",
    ),
    `Para las devoluciones por cambio de opinión que cumplan los requisitos, debes enviar tu solicitud dentro de los **${returnPeriod}** siguientes a la recepción de tu pedido.`,
    nest(
      "Por lo general, los artículos devueltos deben:",
      "Estar sin usar, sin poner y sin lavar.",
      "Estar en su estado original.",
      "Conservar todas las etiquetas originales.",
      "Devolverse en su embalaje original, cuando corresponda.",
      "Ir acompañados de un comprobante de compra o de la confirmación del pedido.",
    ),
    "Los artículos que se hayan usado, lavado, modificado, dañado por el uso o devuelto en un estado inadecuado podrían no admitir una devolución por cambio de opinión.",
    "Estas condiciones no limitan los derechos que puedas tener cuando un artículo es defectuoso, inseguro o da derecho por otro motivo a una solución prevista por la ley.",
  ),
  h("2. Artículos que no admiten devolución por cambio de opinión"),
  ul(
    "Por motivos de higiene, seguridad y estado del producto, algunos artículos podrían no admitir devoluciones por cambio de opinión una vez abiertos, puestos o usados.",
    nest(
      "Entre ellos pueden estar:",
      "Ropa interior y lencería.",
      "Artículos marcados como venta final o no retornables, cuando la ley lo permita.",
      "Productos hechos a medida o personalizados.",
      "Artículos dañados o modificados después de la entrega por el uso del cliente.",
    ),
    "Esta exclusión no se aplica cuando un producto es defectuoso o cuando la legislación de protección al consumidor aplicable exige una devolución, una sustitución o un reembolso.",
  ),
  h("3. Política de cambios"),
  ul(
    "Si recibes un artículo que no te queda como esperabas o prefieres otra talla o color disponible, puedes solicitar un cambio, según la disponibilidad del producto y las condiciones de devolución aplicables.",
    nest(
      "Para poder hacer un cambio:",
      "El artículo debe cumplir las condiciones de devolución aplicables.",
      `La solicitud de cambio debe enviarse dentro de los ${returnPeriod}.`,
      "El artículo de sustitución solicitado debe estar disponible.",
      "El artículo original debe devolverse en un estado que cumpla los requisitos.",
    ),
    "Si la talla, el color o el artículo de sustitución que prefieres no está disponible, nos pondremos en contacto contigo para hablar de otras opciones.",
    "Cualquier diferencia de precio entre el artículo original y el de sustitución se te comunicará antes de completar el cambio.",
  ),
  h("4. Artículos dañados, defectuosos o incorrectos"),
  ul(
    "Nos aseguramos de revisar bien cada pedido antes de enviarlo.",
    "Aun así, si recibes un artículo dañado, defectuoso o distinto del que pediste, ponte en contacto con nosotros lo antes posible.",
    nest(
      "Al enviar tu reclamación, incluye:",
      "Tu número de pedido o comprobante de compra.",
      "Una descripción clara del problema.",
      "Fotos o vídeos del artículo afectado, si es posible.",
    ),
    "Nuestro equipo revisará tu reclamación y te comunicará la solución adecuada.",
    "Según las circunstancias y la legislación de protección al consumidor aplicable, la solución puede ser una sustitución, un cambio, una reparación o un reembolso.",
    "Cuando la devolución se deba a un error nuestro o a un defecto del producto que dé derecho a ella, Retrorift asumirá los gastos razonables de devolución, tal como exige la ley aplicable.",
  ),
  h("5. Cómo solicitar una devolución o un cambio"),
  ul(
    "Para iniciar una devolución o un cambio, sigue estos pasos:",
    "**Paso 1: Contáctanos**",
    `Envía tu solicitud de devolución o cambio a ${STORE.email} o mediante el formulario «Hacer una devolución» que encontrarás más abajo.`,
    "**Paso 2: Indica los datos de tu pedido**",
    "Incluye tu número de pedido, el artículo que quieres devolver o cambiar y el motivo de tu solicitud.",
    "**Paso 3: Espera la confirmación**",
    "Nuestro equipo revisará tu solicitud y te indicará cómo continuar, incluida la dirección de devolución o las instrucciones de envío correspondientes.",
    "**Paso 4: Devuelve el artículo**",
    "Embala bien el artículo y envíalo según el método de devolución aprobado que te indique nuestro equipo.",
    "**Paso 5: Revisión y resolución**",
    "Cuando recibamos el artículo devuelto, lo revisaremos si corresponde y te comunicaremos el resultado de tu solicitud.",
  ),
  slot("faq"),
  slot("make-return"),
  h("6. Política de reembolsos"),
  ul(
    nest(
      "Podemos emitir un reembolso cuando:",
      "Se ha aprobado una devolución que cumple los requisitos.",
      "Un producto es defectuoso o está dañado y el reembolso es la solución adecuada.",
      "Se ha entregado un artículo incorrecto y el reembolso se ha acordado o lo exige la ley.",
      "Un pedido se cancela o no puede completarse en circunstancias en las que corresponde un reembolso.",
      "La ley aplicable exige un reembolso por otro motivo.",
    ),
    "Por lo general, los reembolsos aprobados se harán al método de pago original o a otro método acordado entre ambas partes.",
    "El tiempo que tarde el reembolso en verse reflejado en tu cuenta puede depender de tu proveedor de pagos o de tu entidad financiera.",
    "Ten en cuenta que los gastos de envío podrían no ser reembolsables en las devoluciones por cambio de opinión, salvo que la ley aplicable lo exija o que el cargo de envío se deba a un error atribuible a Retrorift.",
  ),
];

export const TERMS_DOC_ES: DocBlock[] = [
  p(
    "Estos Términos del Servicio («Términos») regulan tu acceso y uso del sitio web, la tienda en línea, los productos y los servicios relacionados de Retrorift. Al visitar nuestro sitio web, crear una cuenta, realizar un pedido o interactuar de cualquier otra forma con Retrorift, aceptas quedar obligado por estos Términos.",
  ),
  p(
    "Si no estás de acuerdo con estos Términos, te pedimos que no uses nuestro sitio web ni nuestros servicios.",
  ),
  h("1. Uso de Retrorift"),
  p(
    "Retrorift es una marca de moda que ofrece ropa, accesorios y otros productos de moda a través de su tienda en línea y de otros canales de venta.",
  ),
  p(
    "Solo puedes usar nuestro sitio web y nuestros servicios de conformidad con estos Términos y con la ley aplicable.",
  ),
  p(
    "Eres responsable de proporcionar información correcta al interactuar con nuestro sitio web, crear una cuenta o realizar un pedido. También debes asegurarte de que tu uso de nuestros servicios no vulnere los derechos de terceros ni interfiera en el funcionamiento de nuestro negocio.",
  ),
  h("2. Cuentas de cliente"),
  p("Algunas funciones de nuestro sitio web pueden requerir que crees una cuenta de cliente."),
  p(
    "Al crear una cuenta, te comprometes a proporcionar información correcta y actualizada y a mantener la confidencialidad de tus datos de acceso.",
  ),
  p(
    "Eres responsable de las actividades realizadas a través de tu cuenta y debes avisarnos de inmediato si sospechas de un acceso no autorizado o de un uso indebido.",
  ),
  p("No debes:"),
  ul(
    "Crear una cuenta con información falsa o engañosa.",
    "Suplantar a otra persona o falsear tu identidad.",
    "Intentar acceder a la cuenta de otro cliente sin autorización.",
    "Compartir tus datos de acceso de forma que comprometa la seguridad de tu cuenta.",
    "Usar nuestro sitio web con fines fraudulentos, ilícitos o no autorizados.",
    "Interferir en la seguridad o el funcionamiento de nuestro sitio web.",
  ),
  p(
    "Nos reservamos el derecho de suspender o restringir las cuentas que incumplan estos Términos.",
  ),
  h("3. Productos e información de productos"),
  p(
    "Hacemos esfuerzos razonables para que las descripciones, imágenes, colores, tallas, precios y demás datos de los productos que mostramos en nuestro sitio web sean correctos.",
  ),
  p(
    "Sin embargo, los colores y el aspecto reales de los productos pueden variar ligeramente según la configuración de la pantalla, la iluminación, la fotografía y el dispositivo.",
  ),
  p(
    "Las imágenes de los productos son ilustrativas y no siempre reflejan cada pequeño detalle del artículo físico.",
  ),
  p(
    "Nos reservamos el derecho de corregir descripciones, actualizar información, modificar nuestra oferta o dejar de vender productos en cualquier momento y sin previo aviso.",
  ),
  h("4. Pedidos y compras"),
  p(
    "Cuando realizas un pedido en Retrorift, solicitas comprar los productos seleccionados a los precios que se muestran al finalizar la compra.",
  ),
  p(
    "Un pedido se considera aceptado una vez que el pago se ha confirmado correctamente y te hemos enviado la confirmación del pedido, sin perjuicio de los derechos de cancelación o reembolso aplicables.",
  ),
  p(
    "Nos reservamos el derecho de rechazar, cancelar o limitar pedidos cuando sea necesario, por ejemplo en casos de sospecha de fraude, precios incorrectos, falta de disponibilidad del producto u otras circunstancias excepcionales.",
  ),
  p(
    "Si cancelamos un pedido después de recibir el pago, tomaremos medidas razonables para tramitar el reembolso a través del método de pago correspondiente.",
  ),
  p("Eres responsable de revisar los datos de tu pedido antes de completar la compra."),
  h("5. Precios y pagos"),
  p(
    "Todos los precios de los productos se muestran en nuestro sitio web en la moneda correspondiente.",
  ),
  p(
    "Los precios pueden cambiar con el tiempo. Sin embargo, los cambios de precio normalmente no afectarán a los pedidos ya confirmados.",
  ),
  p("El pago debe realizarse con los métodos de pago disponibles al finalizar la compra."),
  p(
    "Los pagos pueden tramitarse a través de proveedores de pago externos, y tus transacciones pueden estar sujetas a sus propios términos y condiciones.",
  ),
  p(
    "Retrorift no se hace responsable de los fallos en el procesamiento de pagos causados por proveedores externos, aunque haremos esfuerzos razonables para ayudarte con cualquier consulta sobre pagos.",
  ),
  p(
    "Los gastos de envío, cargos adicionales o impuestos aplicables se indicarán al finalizar la compra cuando corresponda.",
  ),
  h("6. Envío y entrega"),
  p(
    "Procuramos preparar y entregar los pedidos dentro de los plazos estimados que te indicamos al finalizar la compra o en nuestros mensajes de confirmación del pedido.",
  ),
  p(
    "Los plazos de entrega pueden variar según tu ubicación, la disponibilidad del producto, la logística, los días festivos y otras circunstancias ajenas a nuestro control.",
  ),
  p("Eres responsable de proporcionar datos de entrega correctos al realizar un pedido."),
  p(
    "Retrorift no se hace responsable de los retrasos o entregas fallidas causados por direcciones incorrectas o incompletas proporcionadas por el cliente, aunque haremos esfuerzos razonables para ayudar a resolver estos problemas.",
  ),
  p(
    "Una vez que el pedido se entrega a la empresa de transporte designada, la entrega puede estar sujeta a los procedimientos y condiciones de dicha empresa.",
  ),
  h("7. Devoluciones, cambios y reembolsos"),
  p(
    "Queremos que quedes satisfecho con tu compra. Sin embargo, las devoluciones, los cambios y los reembolsos están sujetos a la política de devoluciones y cambios de Retrorift vigente.",
  ),
  p(
    "Que se admitan puede depender del estado del producto, del tiempo transcurrido desde la entrega, del motivo de la solicitud y de otras condiciones indicadas en nuestra política.",
  ),
  p(
    "Los productos podrían no admitir devolución ni cambio si se han usado, lavado, dañado, modificado o utilizado más allá de lo razonablemente necesario para examinarlos, salvo que la legislación de protección al consumidor aplicable disponga otra cosa.",
  ),
  p(
    "Es posible que te pidamos un comprobante de compra y los datos pertinentes al enviar una solicitud de devolución o cambio.",
  ),
  p(
    "Por lo general, los reembolsos aprobados se harán al método de pago original o a otro método acordado.",
  ),
  p(
    "Nada de lo dispuesto en estos Términos limita los derechos del consumidor que legalmente no puedan excluirse ni restringirse.",
  ),
  h("8. Disponibilidad de productos y existencias"),
  p("Todos los productos que se muestran en nuestro sitio web están sujetos a disponibilidad."),
  p(
    "Hacemos esfuerzos razonables para mantener actualizada la información de existencias, pero pueden producirse discrepancias ocasionales.",
  ),
  p(
    "Si un producto deja de estar disponible después de que hayas realizado tu pedido, podemos contactarte para ofrecerte alternativas, un nuevo plan de entrega o un reembolso, según corresponda.",
  ),
  p(
    "Nos reservamos el derecho de limitar cantidades, dejar de vender productos o modificar nuestras colecciones sin previo aviso.",
  ),
  h("9. Preventas y lanzamientos especiales"),
  p(
    "Retrorift puede ofrecer ocasionalmente productos mediante campañas de preventa, lanzamientos limitados u otras modalidades de compra especiales.",
  ),
  p(
    "Cuando un producto se ofrezca en preventa, te indicaremos antes de la compra, cuando corresponda, el plazo estimado de producción, disponibilidad o entrega.",
  ),
  p(
    "Al realizar una compra en preventa, aceptas que la entrega puede tardar más que la de los productos disponibles en existencias.",
  ),
  p(
    "Haremos esfuerzos razonables para comunicarte cualquier cambio importante que afecte a la entrega de una preventa.",
  ),
  p(
    "Si no podemos completar una preventa confirmada, nos pondremos en contacto con los clientes afectados y les ofreceremos una solución adecuada, incluido un reembolso cuando corresponda.",
  ),
  h("10. Responsabilidades del cliente y uso aceptable"),
  p("Al usar el sitio web y los servicios de Retrorift, te comprometes a no:"),
  ul(
    "Usar el sitio web para actividades ilícitas o fraudulentas.",
    "Enviar información falsa, engañosa o no autorizada.",
    "Intentar acceder sin autorización a nuestros sistemas o a las cuentas de clientes.",
    "Subir software malicioso o código dañino.",
    "Interferir en el funcionamiento, la seguridad o el rendimiento del sitio web.",
    "Copiar, reproducir o distribuir el contenido del sitio web sin permiso.",
    "Usar herramientas automatizadas para extraer datos del sitio web o información de productos sin autorización.",
    "Realizar actividades que vulneren nuestra propiedad intelectual o los derechos de terceros.",
  ),
  p(
    "Nos reservamos el derecho de restringir el acceso, suspender cuentas o tomar otras medidas adecuadas cuando se incumplan estas normas.",
  ),
  h("11. Promociones, descuentos y ofertas especiales"),
  p(
    "Retrorift puede ofrecer de vez en cuando campañas promocionales, códigos de descuento, ofertas por tiempo limitado o precios especiales.",
  ),
  p(
    "Las ofertas promocionales pueden estar sujetas a condiciones específicas, como periodos de validez, productos excluidos, importes mínimos de compra y límites de uso.",
  ),
  p(
    "Salvo que se indique expresamente lo contrario, los descuentos promocionales no se pueden combinar con otras ofertas ni canjear por dinero.",
  ),
  p(
    "Nos reservamos el derecho de modificar, suspender o retirar ofertas promocionales cuando sea necesario, de acuerdo con la ley aplicable y con los compromisos ya adquiridos con los clientes.",
  ),
  h("12. Propiedad intelectual"),
  p(
    "Toda la propiedad intelectual asociada a Retrorift, incluidos su nombre, logotipo, imagen de marca, diseño del sitio web, fotografías de productos, gráficos, textos, diseños y demás materiales originales, pertenece a Retrorift o a sus respectivos licenciantes.",
  ),
  p(
    "Puedes acceder a estos materiales y usarlos con fines personales y no comerciales en relación con tus compras o tu interacción con nuestra marca.",
  ),
  p(
    "No debes copiar, reproducir, modificar, distribuir, publicar, vender ni explotar comercialmente nuestra propiedad intelectual sin autorización previa por escrito.",
  ),
  p("Nada de lo dispuesto en estos Términos te transfiere la propiedad intelectual de Retrorift."),
  h("13. Reseñas de usuarios y contenido enviado"),
  p(
    "Si nuestro sitio web te permite enviar reseñas, comentarios, fotografías, testimonios u otro contenido, sigues siendo responsable del material que aportes.",
  ),
  p(
    "Al enviar contenido, confirmas que cuentas con los derechos y permisos necesarios para compartirlo.",
  ),
  p(
    "Te comprometes a no enviar contenido ilícito, engañoso, abusivo, difamatorio, discriminatorio, que vulnere derechos de terceros o que sea inapropiado por cualquier otro motivo.",
  ),
  p(
    "Cuando envíes contenido para su publicación en nuestro sitio web o en nuestras plataformas oficiales, concedes a Retrorift un derecho no exclusivo y libre de regalías para mostrar y usar ese contenido en relación con la función del sitio web o la finalidad para la que lo enviaste, de acuerdo con la ley aplicable y con cualquier consentimiento adicional que sea necesario.",
  ),
  p(
    "Nos reservamos el derecho de retirar el contenido que incumpla estos Términos o la ley aplicable.",
  ),
  h("14. Servicios y enlaces de terceros"),
  p(
    "Nuestro sitio web puede contener enlaces a sitios web de terceros, plataformas de pago, servicios de entrega, redes sociales u otros servicios externos.",
  ),
  p(
    "Estos servicios funcionan de forma independiente y pueden tener sus propios términos, condiciones y políticas de privacidad.",
  ),
  p(
    "Retrorift no controla ni asume responsabilidad alguna por el contenido, la disponibilidad, la seguridad o las prácticas de los servicios de terceros.",
  ),
  p("Tu interacción con dichos servicios está sujeta a sus respectivos términos y políticas."),
  p("Haremos esfuerzos razonables para responder a las consultas en un plazo adecuado."),
];

export const PRIVACY_DOC_ES: DocBlock[] = [
  p(
    "En Retrorift valoramos tu privacidad y nos comprometemos a proteger la información personal que compartes con nosotros. Tanto si estás viendo nuestras colecciones como si haces un pedido, creas una cuenta o interactúas con nuestra marca, queremos que tengas la tranquilidad de que tu información se trata de forma responsable.",
  ),
  p(
    "Esta Política de Privacidad explica qué información recopilamos, cómo la usamos y protegemos, cuándo podemos compartirla y qué opciones tienes al usar nuestro sitio web y nuestros servicios.",
  ),
  h("1. Información que recopilamos"),
  p(
    "Según cómo interactúes con Retrorift, podemos recopilar las siguientes categorías de información:",
  ),
  sub("Información personal y de la cuenta"),
  p(
    "Cuando creas una cuenta, haces un pedido o te suscribes a nuestras novedades, podemos recopilar datos como tu nombre completo, dirección de correo electrónico, número de teléfono, datos de acceso y cualquier otra información que decidas proporcionarnos.",
  ),
  sub("Información de pedidos y compras"),
  p(
    "Cuando compras productos de Retrorift, podemos recopilar datos sobre tus transacciones, como los artículos comprados, el número de pedido, el historial de pedidos, la fecha de compra, las tallas, colores y cantidades seleccionados y tus preferencias de pedido.",
  ),
  sub("Información de envío y entrega"),
  p(
    "Para preparar y entregar tus pedidos, podemos recopilar tu dirección de entrega, tu dirección de facturación, tu número de contacto y otra información necesaria para completar tu compra.",
  ),
  sub("Información de pago"),
  p(
    "Cuando haces una compra, la información de pago se procesa a través de nuestros proveedores de pago externos. Podemos recibir referencias de transacción, confirmaciones de pago y datos relacionados, pero no necesitamos guardar nosotros los datos completos de tu tarjeta.",
  ),
  sub("Información de navegación y uso"),
  p(
    "Podemos recopilar información técnica sobre cómo interactúas con nuestro sitio web, como las páginas visitadas, los productos vistos, las búsquedas, la actividad de navegación, el tipo de dispositivo, la información del navegador, la dirección IP y otros datos de uso.",
  ),
  sub("Información de comunicaciones y atención al cliente"),
  p(
    "Cuando te pones en contacto con nosotros por correo electrónico, redes sociales, nuestro sitio web u otros canales, podemos recopilar tu nombre, tus datos de contacto, tus mensajes, consultas y comentarios, y cualquier otra información que nos proporciones durante la conversación.",
  ),
  h("2. Cómo usamos tu información"),
  p("Usamos la información que recopilamos para:"),
  ul(
    "Crear y gestionar cuentas de cliente.",
    "Tramitar, confirmar y completar pedidos.",
    "Organizar el envío, la entrega y el seguimiento de pedidos.",
    "Procesar pagos, reembolsos y cambios.",
    "Ofrecer atención al cliente y responder a consultas.",
    "Enviar confirmaciones de pedido, actualizaciones de entrega y otras comunicaciones sobre tus transacciones.",
    "Compartir ofertas promocionales, lanzamientos de productos, colecciones y novedades de la marca cuando esté permitido.",
    "Conocer las preferencias de los clientes y mejorar nuestros productos y la experiencia de compra.",
    "Supervisar el rendimiento del sitio web y mejorar su funcionamiento.",
    "Detectar y prevenir transacciones fraudulentas, amenazas de seguridad y actividades no autorizadas.",
    "Cumplir las obligaciones legales y reglamentarias aplicables.",
  ),
  p("No vendemos tu información personal a terceros."),
  h("3. Pedidos, compras e información del cliente"),
  p(
    "Cuando haces un pedido en Retrorift, la información que proporcionas se usa para tramitar tu compra y garantizar que la entrega se realice correctamente.",
  ),
  p(
    "La información de tu pedido puede incluir los productos seleccionados, las tallas, los colores, las cantidades, el estado del pago y los datos de entrega.",
  ),
  p(
    "Podemos usar esta información para gestionar la preparación de pedidos, tramitar devoluciones o cambios, resolver problemas relacionados con las compras y ofrecerte la atención al cliente que corresponda.",
  ),
  p(
    "Eres responsable de que la información que envías al finalizar la compra sea correcta y esté actualizada.",
  ),
  h("4. Cómo compartimos tu información"),
  p(
    "Podemos compartir tu información con proveedores de servicios externos de confianza cuando sea necesario para gestionar nuestro negocio y prestar nuestros servicios.",
  ),
  p("Entre ellos pueden estar:"),
  ul(
    "Procesadores de pago que facilitan las transacciones.",
    "Empresas de entrega y logística encargadas de enviar los pedidos.",
    "Proveedores de alojamiento y mantenimiento del sitio web.",
    "Proveedores de servicios de correo electrónico y comunicación.",
    "Proveedores de servicios de analítica y marketing.",
    "Proveedores de seguridad y prevención del fraude.",
  ),
  p(
    "También podemos revelar información personal a autoridades públicas, organismos reguladores u otras partes pertinentes cuando la ley lo exija o sea necesario para proteger nuestros derechos legales.",
  ),
  p(
    "Esperamos que los proveedores externos que tratan información en nuestro nombre la usen solo para fines autorizados y apliquen las medidas de protección adecuadas.",
  ),
  h("5. Cookies y tecnologías similares"),
  p(
    "Retrorift puede usar cookies y tecnologías similares para mejorar tu experiencia de navegación y de compra.",
  ),
  p("Estas tecnologías pueden ayudarnos a:"),
  ul(
    "Recordar tus preferencias y tu actividad de compra.",
    "Mantener activas las sesiones de tu cuenta.",
    "Entender cómo interactúan los visitantes con nuestro sitio web.",
    "Mejorar el funcionamiento y el rendimiento del sitio web.",
    "Ofrecerte recomendaciones de productos y contenido de marketing relevantes.",
  ),
  p(
    "Puedes gestionar o desactivar algunas cookies desde la configuración de tu navegador. Sin embargo, desactivar ciertas cookies puede afectar al funcionamiento de algunas funciones del sitio web.",
  ),
  h("6. Comunicaciones comerciales y promocionales"),
  p(
    "Podemos usar tus datos de contacto para informarte sobre nuevas colecciones, lanzamientos de productos, ofertas especiales, promociones y otras novedades de la marca.",
  ),
  p(
    "Cuando sea necesario, obtendremos tu consentimiento antes de enviarte comunicaciones promocionales.",
  ),
  p(
    "Puedes darte de baja de los correos de marketing en cualquier momento con la opción para cancelar la suscripción que incluyen nuestros mensajes o contactándonos directamente.",
  ),
  p(
    "Ten en cuenta que darte de baja de las comunicaciones promocionales no impedirá que te enviemos mensajes esenciales sobre tus pedidos, pagos, entregas o tu cuenta.",
  ),
  h("7. Conservación de datos"),
  p(
    "Conservamos la información personal solo durante el tiempo razonablemente necesario para cumplir los fines descritos en esta Política de Privacidad.",
  ),
  p("Esto puede incluir conservar información para:"),
  ul(
    "Mantener registros de clientes y transacciones.",
    "Completar pedidos y entregas pendientes.",
    "Tramitar devoluciones, reembolsos y cambios.",
    "Responder a consultas y reclamaciones de clientes.",
    "Cumplir requisitos legales, contables y reglamentarios.",
    "Prevenir el fraude y proteger nuestro negocio.",
  ),
  p(
    "Cuando la información personal deje de ser necesaria, tomaremos medidas razonables para eliminarla o destruirla de forma segura, de acuerdo con los plazos legales de conservación aplicables.",
  ),
  h("8. Tus opciones y derechos de privacidad"),
  p(
    "Según tu ubicación y la legislación de protección de datos aplicable, puedes tener ciertos derechos sobre tu información personal, entre ellos el derecho a:",
  ),
  ul(
    "Solicitar acceso a la información personal que tenemos sobre ti.",
    "Solicitar la corrección de información incorrecta o incompleta.",
    "Solicitar la eliminación de tu información personal.",
    "Oponerte a ciertos tipos de tratamiento de datos o solicitar que se limiten.",
    "Retirar tu consentimiento cuando el tratamiento se base en él.",
    "Solicitar una copia de determinada información personal.",
    "Darte de baja de las comunicaciones promocionales.",
  ),
  p(
    "Para ejercer cualquiera de estos derechos, puedes contactarnos con los datos que figuran en la sección Contáctanos de esta política.",
  ),
  p(
    "Es posible que tengamos que verificar tu identidad antes de tramitar determinadas solicitudes.",
  ),
  h("9. Privacidad de los menores"),
  p(
    "El sitio web y los servicios de Retrorift están dirigidos al público general y no están pensados específicamente para menores.",
  ),
  p(
    "No recopilamos a sabiendas información personal de menores cuando la ley aplicable lo prohíbe.",
  ),
  p(
    "Si descubrimos que hemos recopilado información personal de un menor sin el consentimiento o la base legal necesarios, tomaremos medidas razonables para corregir la situación, incluida la eliminación de la información cuando corresponda.",
  ),
  h("10. Seguridad de los datos"),
  p(
    "Aplicamos medidas técnicas y organizativas razonables para proteger la información personal que se nos confía frente a accesos no autorizados, pérdida, uso indebido, alteración o divulgación.",
  ),
  p(
    "Estas medidas pueden incluir conexiones seguras al sitio web, acceso restringido a la información personal y el uso de proveedores de servicios externos de confianza.",
  ),
  p(
    "Sin embargo, ningún método de transmisión o almacenamiento de información en internet puede garantizar una seguridad absoluta. Aunque trabajamos para proteger tu información, no podemos garantizar la eliminación de todos los riesgos de seguridad.",
  ),
  // The policy refers to a "Contáctanos" section; this is it, filled from site.ts.
  h("Contáctanos"),
  p(`**Correo electrónico:** ${STORE.email}`),
  p(`**Dirección:** ${STORE.addressLines.join(" ")}`),
  ...(STORE.website ? [p(`**Sitio web:** ${STORE.website}`)] : []),
  p(
    "Haremos esfuerzos razonables para responder a las consultas sobre privacidad en un plazo adecuado.",
  ),
];
