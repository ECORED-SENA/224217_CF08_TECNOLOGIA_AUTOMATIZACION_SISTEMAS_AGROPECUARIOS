<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Planeación de recursos e inventarios
      p.mb-5 Ningún programa de producción se cumple sin los recursos necesarios en el momento oportuno. Este capítulo aborda la planeación de recursos y la gestión de los inventarios en sistemas productivos automatizados.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Planeación de recursos
      p.mb-5 La planeación de recursos consiste en anticipar qué se necesita, cuánto, cuándo y dónde para cumplir las metas de producción. Sin ella, una siembra puede retrasarse por falta de semilla, un lote de pollos puede quedar sin alimento o una bomba de riego averiada puede detener la operación en plena temporada seca.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto e importancia de la planeación de recursos
      p.mb-5 La #[b planeación de recursos] es el proceso de identificar, cuantificar, programar y asegurar los recursos humanos, materiales, tecnológicos y financieros que requiere un plan de producción. Su importancia radica en que reduce la improvisación, evita desperdicios y sobrecostos, mejora el uso de la capacidad instalada y permite negociar con proveedores con anticipación (Heizer y Render, 2014).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de recursos y su disponibilidad
      .caja-1(data-aos="zoom-in").mb-5
        p.mb-0 Los recursos se agrupan en humanos (personal operativo, técnico y administrativo), materiales (insumos, empaques, repuestos), tecnológicos (maquinaria, sistemas de riego, sensores, software), financieros (capital de trabajo, crédito) y naturales (tierra, agua, energía). La #[b disponibilidad] es la cantidad de cada recurso con la que efectivamente se cuenta en el momento requerido; no basta con tenerlo, hay que tenerlo a tiempo y en condiciones de uso.
      p.mb-5 Los recursos para la producción y la pregunta clave para verificar su disponibilidad se presentan enseguida.
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img1.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img2.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Humano
                    p.mb-0.text-center Incluye operarios, técnico de riego, administrador. La pregunta clave sobre su disponibilidad es ¿Hay personal capacitado en temporada de cosecha?
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Material
                    p.mb-0.text-center Incluye semillas, fertilizantes, empaques. La pregunta clave sobre su disponibilidad es ¿Llegan antes de la fecha de siembra?
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Tecnológico
                    p.mb-0.text-center Incluye tractor, controlador de riego, sensores. La pregunta clave sobre su disponibilidad es ¿Están en funcionamiento y calibrados?
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Financiero
                    p.mb-0.text-center Incluye capital de trabajo, crédito. La pregunta clave sobre su disponibilidad es ¿Cubre los gastos hasta la primera venta?
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Natural
                    p.mb-0.text-center Incluye agua, suelo, energía. La pregunta clave sobre su disponibilidad es ¿Alcanza el agua en la época seca?
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Técnicas y métodos de planeación
      p.mb-5 Existen varias técnicas complementarias. La #[b planeación agregada] define, para un horizonte de meses, los niveles generales de producción, personal e inventario. El plan maestro de producción detalla qué producir y en qué periodo. La planeación de requerimientos de materiales (MRP) calcula las cantidades de cada insumo a partir de lo que se va a producir, descontando lo que ya hay en inventario (Heizer y Render, 2014). En el campo, además, se usan el calendario de labores del cultivo y las fichas técnicas o paquetes tecnológicos, que indican las cantidades de insumos por hectárea o por animal.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Una finca sembrará 3 ha de maíz. La ficha técnica indica 20 kg de semilla por hectárea y 300 kg de fertilizante de siembra por hectárea. Requerimiento bruto: 60 kg de semilla y 900 kg de fertilizante. Si en bodega hay 10 kg de semilla y 250 kg de fertilizante, el requerimiento neto es 50 kg de semilla y 650 kg de fertilizante (13 bultos de 50 kg).
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img7.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Proceso y características de la planeación de recursos
      p.mb-5 A continuación, se presenta un video sobre el proceso de planeación de los recursos para la producción agropecuaria, sus pasos y las características que debe tener una buena planeación.
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. El proceso de planeación de recursos
      .row.justify-content-center.mb-0
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 3.
            span Proceso de planeación de recursos
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t2/img8.png', alt=' Proceso de planeación de recursos en cinco pasos: definir metas de cantidad, calidad y fechas; calcular requerimientos mediante fichas técnicas y MRP; verificar inventario, personal y equipos; identificar la diferencia entre lo requerido y lo disponible; y programar compras, contratación y mantenimiento. El resultado son recursos disponibles a tiempo para producir.').m-auto
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Inventarios en sistemas productivos automatizados
      p.mb-5 Los inventarios son los recursos físicos que una empresa guarda para usarlos o venderlos. En una producción agropecuaria automatizada no solo se almacenan semillas y fertilizantes, sino también sensores, actuadores, controladores, repuestos de bombas y componentes del sistema de riego. Un inventario mal gestionado puede detener la operación o inmovilizar dinero en productos que se vencen.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto e importancia del inventario
      p.mb-5 El #[b inventario] es la existencia de bienes que una organización mantiene para su uso futuro en la producción, el mantenimiento o la venta. Su importancia está en que amortigua la diferencia entre el momento en que se compra y el momento en que se usa, protege contra retrasos de proveedores y aprovecha descuentos por volumen. Sin embargo, mantener inventario cuesta, porque ocupa espacio, inmoviliza capital y está expuesto a daño, robo o vencimiento (Heizer y Render, 2014).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de inventarios
      .caja-1.color-1(data-aos="zoom-in").mb-5
        p.mb-0 En un sistema productivo agropecuario automatizado conviven inventarios de naturaleza muy diferente, que requieren condiciones de almacenamiento distintas.
      p.mb-5 Cada tipo de inventario requiere un cuidado particular, como se explica a continuación.
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Insumos agrícolas
                  p.mb-0 Incluye semillas, fertilizantes, agroquímicos. Su cuidado principal es fecha de vencimiento y compatibilidad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img9.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Repuestos
                  p.mb-0 Incluye rodamientos, sellos de bomba, correas. Su cuidado principal es referencia exacta y existencia mínima.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img10.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Componentes electrónicos y tecnológicos
                  p.mb-0 Incluye sensores, actuadores, controladores, electroválvulas. Su cuidado principal es protección de humedad y descargas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img11.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Materiales de riego automatizado
                  p.mb-0 Incluye goteros, filtros, tubería, conectores. Su cuidado principal es protección solar y orden por diámetro.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img12.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Producto terminado
                  p.mb-0 Incluye fruta empacada, huevo, leche. Su cuidado principal es temperatura y rotación.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img13.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Clasificación y codificación de existencias
      p.mb-5 La #[b clasificación ABC] ordena los artículos según su valor de uso anual. Los de clase A son pocos artículos que representan la mayor parte del valor y exigen control estricto; los de clase B tienen control intermedio; y los de clase C son muchos artículos de bajo valor con control sencillo (Heizer y Render, 2014). La #[b codificación] asigna a cada artículo un código único que identifica su familia, tipo y referencia, lo que evita confusiones entre productos parecidos.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img14.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Una finca codifica así: familia de dos letras, tipo de dos letras y consecutivo. FE-NP-001 corresponde a fertilizante (FE), compuesto NPK (NP), referencia 1; EL-SH-004 es un componente electrónico (EL), sensor de humedad (SH), referencia 4. Si el controlador de riego (clase A) cuesta $1.800.000 y se usa a diario, se revisa semanalmente; los conectores de goteo (clase C) se revisan una vez al mes.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Control de existencias
      p.mb-5 El #[b control de existencias] mantiene la información de entradas, salidas y saldos de cada artículo. Se apoya en la tarjeta o registro de kárdex, el conteo físico periódico y parámetros como el stock mínimo (cantidad por debajo de la cual se corre riesgo de desabastecimiento), el stock máximo (tope para no sobrealmacenar) y el punto de pedido, que se calcula como el consumo diario multiplicado por el tiempo de entrega del proveedor, más un inventario de seguridad.
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t2/img15.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-2_p
            h5 Ejemplo resuelto
            p.mb-0 Un galpón consume 4 bultos diarios de alimento balanceado; el proveedor tarda 3 días en entregar y se mantiene un inventario de seguridad de 6 bultos. Punto de pedido = (4 × 3) + 6 = 18 bultos. Cuando la bodega llegue a 18 bultos, debe hacerse el pedido.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Principios de almacenamiento, rotación y trazabilidad
      p.mb-5 El almacenamiento adecuado separa productos incompatibles, protege de humedad, sol y plagas, y rotula todo con claridad. La #[b rotación] más usada es #[b PEPS] (primero en entrar, primero en salir), que evita vencimientos; en productos perecederos se aplica también el criterio de primero en vencer, primero en salir. La #[b trazabilidad] es la capacidad de seguir un producto o insumo a lo largo de su recorrido, es decir, saber de qué lote de fertilizante se aplicó a qué lote de cultivo y cuándo, algo que exigen la certificación en BPA y los mercados de exportación (ICA, 2020).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Inventario y continuidad operativa
      p.mb-5 En un sistema automatizado, la falta de un componente puede detener todo el proceso. Si falla la única electroválvula del sector principal de riego y no hay repuesto, el cultivo queda sin agua hasta que llegue uno nuevo. Por eso se define un #[b inventario crítico] de repuestos y componentes tecnológicos cuya ausencia afectaría la continuidad operativa, y se mantiene siempre disponible.
      .row.justify-content-center.mb-0
        .col-xl-6
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 4.
            span Ciclo de gestión del inventario
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t2/img16.png', alt='Ciclo de gestión del inventario con cinco etapas conectadas: clasificar por tipo y categoría ABC; codificar cada elemento con un código único; almacenar en condiciones adecuadas y aplicar PEPS; controlar mediante kárdex, conteos y trazabilidad; y reponer al llegar al punto de pedido. La continuidad operativa ocupa el centro del ciclo.').m-auto

</template>

<script>
export default {
  name: 'Tema2',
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
