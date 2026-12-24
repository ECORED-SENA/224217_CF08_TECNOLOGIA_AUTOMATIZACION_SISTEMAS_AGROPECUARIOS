<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 5
        h1 Estrategias de mercadeo y programa de producción
      p.mb-5 Producir tiene sentido cuando existe un mercado y un plan para atenderlo. Este capítulo reúne las estrategias de mercadeo, el programa de producción y las herramientas de análisis que lo sustentan.
      #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.1 Estrategias de mercadeo
      p.mb-5 Producir bien no basta: lo producido, o el servicio que se ofrece, debe llegar a clientes dispuestos a pagar por él. El mercadeo conecta el programa de producción con el mercado, porque ayuda a decidir qué producir, para quién, a qué precio y por qué canal. En la producción agropecuaria automatizada, además de productos, se ofrecen servicios como instalación de sistemas de riego, monitoreo de cultivos o asistencia técnica.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Definición y tipos de estrategias de mercadeo
      .caja-1.color-2(data-aos="zoom-in").mb-5
        p.mb-0 El #[b mercadeo] es el proceso mediante el cual una organización crea valor para sus clientes y construye relaciones con ellos, con el fin de obtener a cambio valor para sí misma (Kotler y Armstrong, 2013). Una estrategia de mercadeo es el plan que define a qué clientes atender y cómo satisfacerlos mejor que la competencia. Las estrategias se organizan alrededor de la mezcla de mercadeo, conocida como las 4P, que son producto o servicio, precio, plaza (distribución) y promoción.
      p.mb-5 Las principales estrategias de mercadeo para la empresa agropecuaria se describen enseguida.
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Diferenciación
                  p.mb-0 Consiste en destacar un atributo valorado. Por ejemplo, café especial con trazabilidad por lote.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t5/img1.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Liderazgo en costos
                  p.mb-0 Consiste en ofrecer el precio más competitivo. Por ejemplo, huevo a granel para tiendas de barrio.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t5/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Enfoque o nicho
                  p.mb-0 Consiste en atender un segmento específico. Por ejemplo, hortalizas hidropónicas para restaurantes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t5/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Penetración
                  p.mb-0 Consiste en aumentar participación en mercado actual. Por ejemplo, descuento por volumen a supermercados.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t5/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Desarrollo de mercado
                  p.mb-0 Consiste en llegar a nuevos clientes o regiones. Por ejemplo, exportar aguacate a un nuevo país.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t5/img5.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Investigación y segmentación de mercado
      p.mb-5 La #[b investigación de mercado] recolecta y analiza información sobre clientes, competidores y tendencias para reducir la incertidumbre en las decisiones. Puede basarse en fuentes secundarias (estadísticas oficiales, informes gremiales, precios mayoristas publicados) o primarias (encuestas, entrevistas, registros en campo). La segmentación divide el mercado en grupos de clientes con necesidades y comportamientos similares, según criterios geográficos, demográficos, de comportamiento o de tipo de cliente (hogares, restaurantes, agroindustrias) (Kotler y Armstrong, 2013).
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 9.
            span Criterios de segmentación de mercado
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Criterio
                  th.ajuste-border-tabla.texto-left Variable
                  th.texto-left Ejemplo de segmento
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Geográfico
                  td.ajuste-border-tabla.texto-left Región, zona urbana o rural
                  td.texto-left Restaurantes de una ciudad intermedia
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Demográfico
                  td.ajuste-border-tabla.texto-left Ingreso, edad, tamaño del hogar
                  td.texto-left Hogares que compran orgánicos
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Conductual
                  td.ajuste-border-tabla.texto-left Frecuencia y motivo de compra
                  td.texto-left Compradores semanales en mercado campesino
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo de cliente
                  td.ajuste-border-tabla.texto-left Hogar, empresa, institución
                  td.texto-left Productores que requieren monitoreo de riego
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Desarrollo de servicios y análisis de competencia
      p.mb-5 El #[b desarrollo de servicios] consiste en diseñar o mejorar la oferta a partir de las necesidades detectadas; por ejemplo, un servicio de monitoreo remoto de humedad del suelo para pequeños productores, con instalación, reporte semanal y soporte técnico. El análisis de competencia identifica quiénes ofrecen productos o servicios similares, sus precios, fortalezas y debilidades, para encontrar un espacio en el que la propuesta propia sea más atractiva. Herramientas como la matriz DOFA ayudan a organizar este análisis.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Fijación de precios y canales de distribución
      p.mb-5 La #[b fijación de precios] (pricing) puede basarse en los costos (costo de producción más un margen), en la competencia (precios similares a los del mercado) o en el valor percibido por el cliente (lo que está dispuesto a pagar por la calidad o el servicio diferenciado). El precio nunca debe quedar por debajo del costo unitario calculado en el presupuesto. Los canales de distribución son las rutas por las que el producto llega al cliente, que pueden ser directos (mercados campesinos, venta en finca, comercio electrónico) o indirecto (intermediarios, centrales mayoristas, supermercados, exportadores).
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t5/img6.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Una unidad de hortalizas hidropónicas tiene un costo unitario de $2.000 por lechuga. Con un margen del 40 % sobre el costo, el precio basado en costos es $2.800. Si los restaurantes de la zona pagan hasta $3.500 por lechuga limpia y entregada a domicilio, una estrategia basada en valor permitiría fijar un precio de $3.200, siempre que se cumplan la calidad y la puntualidad prometidas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Análisis de datos de marketing, tendencias y adaptabilidad
      p.mb-5 El #[b análisis de datos de marketing] usa la información de ventas, clientes, precios y redes sociales para detectar patrones, como qué productos se venden más, en qué temporadas y a qué clientes. Las tendencias de mercado actuales en el sector incluyen la demanda de alimentos con trazabilidad y sello de buenas prácticas, la producción sostenible, la compra en línea y los productos listos para consumir. La adaptabilidad es la capacidad de ajustar la oferta, el precio o el canal cuando el mercado cambia, por ejemplo, redirigir la producción a otro comprador cuando cae el precio en la central mayorista.
      .row.justify-content-center.mb-0
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 9.
            span Ruta para definir una estrategia de mercadeo
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t5/img7.png', alt='Ruta para definir una estrategia de mercadeo en cinco pasos: investigar clientes, competencia y tendencias; segmentar el grupo de clientes objetivo; diseñar una oferta de producto o servicio diferenciado; fijar precio y canal de llegada; y evaluar datos y adaptar la estrategia. El resultado es una oferta alineada con el mercado.').m-auto  
      Separador
      #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 5.2 Programa de producción y herramientas de análisis
      p.mb-5 El programa de producción reúne en un solo documento todo lo planeado, es decir, qué se producirá, cuándo, con qué recursos, a qué costo y con qué metas. Las herramientas de análisis permiten verificar si ese programa es viable y, una vez en marcha, si se está cumpliendo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Definición y características del programa de producción
      p.mb-5 El #[b programa de producción] es el plan detallado que establece las actividades, cantidades, fechas, responsables y recursos necesarios para cumplir las metas productivas en un periodo. Es específico (define qué, cuánto, cuándo y quién), coherente con la capacidad instalada y los recursos disponibles, medible mediante indicadores y flexible, porque en el campo el clima y el mercado obligan a ajustes frecuentes. Suele representarse con un cronograma o diagrama de Gantt, que representa cada actividad como una barra en el tiempo.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 10.
            span Extracto de un programa de producción
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Actividad
                  th.ajuste-border-tabla.texto-left Semanas
                  th.ajuste-border-tabla.texto-left Responsable
                  th.texto-left Recurso clave
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Preparación de camas y desinfección
                  td.ajuste-border-tabla.texto-left 1–2
                  td.ajuste-border-tabla.texto-left Operario 1
                  td.texto-left Motocultor, EPP
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trasplante
                  td.ajuste-border-tabla.texto-left 3
                  td.ajuste-border-tabla.texto-left Equipo de campo
                  td.texto-left 3.000 plántulas
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fertirriego automatizado
                  td.ajuste-border-tabla.texto-left 3–20
                  td.ajuste-border-tabla.texto-left Técnico de riego
                  td.texto-left Controlador y fertilizantes
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Monitoreo de plagas
                  td.ajuste-border-tabla.texto-left 3–20
                  td.ajuste-border-tabla.texto-left Técnico agrícola
                  td.texto-left Trampas, registros
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cosecha y selección
                  td.ajuste-border-tabla.texto-left 12–20
                  td.ajuste-border-tabla.texto-left Equipo de cosecha
                  td.texto-left Canastillas, báscula
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Gestión de inventarios, calidad y costos en el programa
      p.mb-5 El programa integra los conceptos vistos: la #[b gestión de inventarios] asegura que insumos y repuestos estén disponibles en cada semana; el control de calidad define los estándares del producto (calibre, color, ausencia de daños, residuos dentro de los límites permitidos) y los puntos donde se verifican; y la gestión de costos compara semanalmente el gasto real con el presupuesto para detectar desviaciones a tiempo (Heizer y Render, 2014).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Eficiencia operativa, optimización de procesos y sostenibilidad
      p.mb-5 La #[b eficiencia operativa] busca producir más con los mismos recursos o lo mismo con menos, eliminando tiempos muertos, reprocesos y desperdicios. La optimización de procesos revisa cómo se hacen las tareas para simplificarlas o automatizarlas, por ejemplo, programar el riego según la humedad del suelo en lugar de hacerlo por horario fijo. La sostenibilidad asegura que el programa sea viable a largo plazo en lo económico, lo social y lo ambiental, mediante el uso racional del agua, manejo integrado de plagas, empleo digno y rentabilidad.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Herramientas de análisis: definición, tipos y selección
      .caja-1(data-aos="zoom-in").mb-5
        p.mb-0 Las #[b herramientas de análisis] son técnicas y aplicaciones que transforman datos en información útil para decidir. Se seleccionan según el tipo de dato, la pregunta que se quiere responder, los conocimientos del usuario y los recursos disponibles; se prefieren opciones accesibles y gratuitas, como las hojas de cálculo en línea, LibreOffice Calc o herramientas gratuitas de representación gráfica.
      p.mb-5 Las herramientas de análisis más útiles para el programa de producción son las siguientes.
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t5/img8.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Hoja de cálculo
                    p.mb-0.text-center Permite registrar, calcular y graficar. Por ejemplo, costos semanales y rendimiento por lote.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Diagrama de Gantt
                    p.mb-0.text-center Permite programar y seguir actividades. Por ejemplo, cronograma del ciclo de cultivo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Diagrama de Pareto
                    p.mb-0.text-center Permite identificar las causas principales. Por ejemplo, causas de rechazo de fruta.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Gráfico de control
                    p.mb-0.text-center Permite vigilar la estabilidad de una variable. Por ejemplo, temperatura diaria del cuarto frío.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Tablero de indicadores
                    p.mb-0.text-center Permite presentar metas y resultados. Por ejemplo, panel de productividad mensual.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t5/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Plataforma IoT
                    p.mb-0.text-center Permite recibir y graficar datos de sensores. Por ejemplo, humedad del suelo en tiempo real.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Análisis, modelado e interpretación de datos
      p.mb-5 El #[b análisis de datos] organiza y resume la información (promedios, totales, tendencias). El #[b modelado de datos] representa relaciones entre variables para estimar resultados; por ejemplo, relacionar la lámina de riego aplicada con el rendimiento para estimar cuánto se cosecharía con distintos niveles de riego. La interpretación de resultados es el paso más importante, pues consiste en dar sentido a las cifras, distinguir entre una variación normal y un problema real, y proponer decisiones. Una gráfica sin interpretación no mejora nada.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Validación, verificación y personalización
      p.mb-5 La #[b verificación] comprueba que el programa se construyó correctamente, es decir, que los cálculos estén bien hechos, que no falten actividades y que los recursos coincidan con el presupuesto. La validación comprueba que el programa sirve para su propósito en la realidad de la empresa, es decir, que es alcanzable con la capacidad instalada y aceptado por quienes lo ejecutarán. La personalización adapta las herramientas y formatos a las necesidades de cada finca; por ejemplo, una pequeña unidad familiar puede trabajar con una hoja de cálculo sencilla, mientras que una agroindustria requiere software especializado.
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 10.
            span Del programa de producción a la validación
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t5/img15.png', alt='Secuencia de construcción y validación del programa de producción: construir actividades, recursos, costos y metas; verificar cálculos y coherencia; ejecutar y registrar datos de campo y sensores; analizar mediante herramientas, gráficos e indicadores; y validar la viabilidad con la empresa. El resultado es un programa confiable y aceptado.').m-auto  

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
