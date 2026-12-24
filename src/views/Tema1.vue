<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 La empresa y los sistemas de producción agropecuarios
      p.mb-5 Planear la producción exige conocer la organización que produce y el sistema en el que lo hace. Este capítulo presenta la empresa agropecuaria y los sistemas de producción agropecuarios.
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 La empresa agropecuaria
      p.mb-5 Toda producción planificada ocurre dentro de una organización, sea una finca familiar, una asociación de productores o una agroindustria. Comprender qué es una empresa, cómo se clasifica y cómo organiza su trabajo en procesos y procedimientos es el punto de partida para planear la producción, porque define quién decide, con qué recursos se cuenta y qué resultados se esperan.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto y características de la empresa
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-6.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right")
            p.mb-0 Una #[b empresa] es una unidad económica que combina recursos humanos, materiales, tecnológicos y financieros para producir bienes o prestar servicios que satisfacen necesidades de un mercado, con el fin de generar valor para sus propietarios y para la sociedad. En el sector agropecuario, una finca que produce aguacate Hass para exportación, una granja porcícola o una planta de beneficio de café son empresas, aunque varíen mucho en tamaño.
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img2.png', alt='').m-auto
        .col-xl
          p.mb-0 Sus características principales son: tiene objetivos definidos; organiza sus recursos de manera sistemática; asume riesgos (climáticos, de precio, sanitarios); se relaciona con un entorno de clientes, proveedores, competidores y autoridades; y debe cumplir normas tributarias, laborales, sanitarias y ambientales.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de empresa
      p.mb-5 Las empresas se clasifican con distintos criterios. En Colombia, el tamaño empresarial (micro, pequeña, mediana y grande) se determina según los ingresos por actividades ordinarias anuales, expresados en unidades de valor tributario (UVT) y diferenciados por sector, como manufactura, servicios o comercio (Ministerio de Comercio, Industria y Turismo, 2019).
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 1.
            span Clasificación de las empresas según distintos criterios
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Criterio
                  th.ajuste-border-tabla.texto-left Tipos
                  th.texto-left Ejemplo agropecuario
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Actividad económica
                  td.ajuste-border-tabla.texto-left Primaria, secundaria, terciaria
                  td.texto-left Cultivo (primaria), procesamiento de lácteos (secundaria), asistencia técnica (terciaria)
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tamaño
                  td.ajuste-border-tabla.texto-left Micro, pequeña, mediana, grande
                  td.texto-left Finca familiar (micro), ingenio azucarero (grande)
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Propiedad del capital
                  td.ajuste-border-tabla.texto-left Privada, pública, mixta
                  td.texto-left Asociación de productores (privada)
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Forma jurídica
                  td.ajuste-border-tabla.texto-left Persona natural, S.A.S., cooperativa, asociación
                  td.texto-left Cooperativa de caficultores
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Finalidad
                  td.ajuste-border-tabla.texto-left Con ánimo o sin ánimo de lucro
                  td.texto-left Asociación de usuarios de un distrito de riego
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Finalidad de la empresa
      p.mb-5 La #[b finalidad] de una empresa responde a la pregunta de para qué existe. Tiene una dimensión económica, que es generar ingresos suficientes para cubrir costos, remunerar el capital y crecer, y una dimensión social, que incluye generar empleo, ofrecer productos inocuos y de calidad, y contribuir al desarrollo del territorio y a la conservación de los recursos naturales. En el campo, estas dos dimensiones son inseparables, pues una finca que agota su suelo o su agua compromete su propia rentabilidad futura.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Procesos y procedimientos empresariales
      p.mb-5 Un #[b proceso] es un conjunto de actividades relacionadas que transforman entradas en salidas con valor agregado. Un procedimiento es la forma específica y documentada de ejecutar una actividad dentro de un proceso (Heizer y Render, 2014). Por ejemplo, el proceso de "producción de tomate bajo invernadero" incluye el procedimiento de "fertirriego diario", que detalla qué solución preparar, en qué dosis, a qué hora y quién registra.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t1/img3.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 Los procesos se agrupan en tres niveles: #[b estratégicos] (dirección, planeación), misionales u operativos (producción, cosecha, poscosecha, comercialización) y de apoyo (compras, mantenimiento, talento humano, contabilidad).
          p.mb-0 Los procesos de una empresa agropecuaria se organizan en tres niveles, que se describen a continuación.
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Estratégico")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img4.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Estratégico
              p.mb-0 Su propósito es definir rumbo y metas. Por ejemplo, elaborar el plan anual de siembras.
        .py-3.py-md-4(titulo="Misional")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img5.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Misional
              p.mb-0 Su propósito es producir y entregar el producto. Por ejemplo, protocolo de cosecha y selección de fruta.
        .py-3.py-md-4(titulo="Apoyo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img6.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Apoyo
              p.mb-0 Su propósito es suministrar recursos y soporte. Por ejemplo, mantenimiento preventivo del sistema de riego.
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 1.
            span Elementos de la empresa agropecuaria
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t1/img7.png', alt='Esquema de la empresa agropecuaria organizado en cuatro componentes: características, que incluyen objetivos, recursos, riesgos y entorno; tipos, según tamaño, actividad y forma jurídica; finalidad económica, social y ambiental; y procesos estratégicos, misionales y de apoyo.').m-auto
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Sistemas de producción agropecuarios
      p.mb-5 Planear la producción exige conocer el sistema en el que se trabaja. No es lo mismo programar las labores de un cultivo de papa a campo abierto en Boyacá que las de un galpón de pollo de engorde automatizado en Santander. El sistema de producción define los recursos necesarios, los tiempos, los riesgos y el grado de tecnología que puede incorporarse.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto de sistema de producción agropecuario
      p.mb-5 Un #[b sistema de producción agropecuario] es la forma en que se organizan y combinan la tierra, el agua, los animales o las plantas, la mano de obra, el capital, la tecnología y la gestión para obtener productos agrícolas, pecuarios o forestales. Como todo sistema, tiene entradas (semillas, alimento, agua, energía, trabajo), procesos (siembra, crianza, manejo sanitario, cosecha) y salidas (productos, subproductos y residuos), y está influido por el clima, el mercado y la normativa.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de sistemas de producción
      p.mb-5 Los sistemas se clasifican según la intensidad en el uso de recursos, el tipo de producción y el destino de lo producido. La tendencia actual combina varios de ellos, como los sistemas silvopastoriles, que integran árboles, pasturas y ganado.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 2.
            span Tipos de sistemas de producción agropecuarios
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo
                  th.ajuste-border-tabla.texto-left Característica
                  th.texto-left Ejemplo
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Extensivo
                  td.ajuste-border-tabla.texto-left Bajo uso de insumos por unidad de área
                  td.texto-left Ganadería de cría en la Orinoquía
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Intensivo
                  td.ajuste-border-tabla.texto-left Alto uso de insumos, tecnología y mano de obra
                  td.texto-left Flores bajo invernadero en la sabana
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Semiintensivo
                  td.ajuste-border-tabla.texto-left Combinación de ambos
                  td.texto-left Lechería con pastoreo y suplementación
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Agrícola
                  td.ajuste-border-tabla.texto-left Producción vegetal
                  td.texto-left Café, arroz, frutales
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pecuario
                  td.ajuste-border-tabla.texto-left Producción animal
                  td.texto-left Avicultura, porcicultura, piscicultura
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Mixto o integrado
                  td.ajuste-border-tabla.texto-left Combina agrícola y pecuario
                  td.texto-left Finca con cultivo, aves y compostaje
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Protegido o automatizado
                  td.ajuste-border-tabla.texto-left Control de variables del ambiente
                  td.texto-left Hidroponía con fertirriego automático
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Características de los sistemas de producción agropecuarios
      p.mb-5 Los sistemas agropecuarios tienen rasgos que los diferencian de la manufactura y que condicionan la planeación. Dependen de #[b ciclos biológicos] que no se pueden acelerar a voluntad; tienen estacionalidad por las temporadas de lluvias y sequía; producen bienes perecederos; están expuestos a riesgos climáticos, sanitarios y de mercado; y requieren cumplir buenas prácticas para garantizar inocuidad. El Instituto Colombiano Agropecuario establece, por ejemplo, los requisitos para certificar predios en Buenas Prácticas Agrícolas, que incluyen registros, manejo de agroquímicos, bienestar de trabajadores y cuidado ambiental (Instituto Colombiano Agropecuario [ICA], 2020).
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 3.
            span Características de los sistemas agropecuarios y su efecto en la planeación
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Característica
                  th.ajuste-border-tabla.texto-left Descripción
                  th.texto-left Implicación para la planeación
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ciclo biológico
                  td.ajuste-border-tabla.texto-left Tiempos fijados por la planta o el animal
                  td.texto-left Programar con calendarios de labores
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Estacionalidad
                  td.ajuste-border-tabla.texto-left Épocas de lluvia y sequía
                  td.texto-left Ajustar fechas de siembra y riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Perecibilidad
                  td.ajuste-border-tabla.texto-left Productos con vida útil corta
                  td.texto-left Coordinar cosecha, frío y venta
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Riesgo
                  td.ajuste-border-tabla.texto-left Clima, plagas y precios variables
                  td.texto-left Prever contingencias y seguros
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Buenas prácticas
                  td.ajuste-border-tabla.texto-left Requisitos de inocuidad y registros
                  td.texto-left Incluir registros en el programa
      .caja-1.color-2(data-aos="zoom-in").mb-5
        h5 Para reflexionar
        p.mb-0 Conviene pensar en un sistema productivo cercano: ¿qué entradas usa?, ¿cuánto dura su ciclo?, ¿qué riesgo climático lo afecta más?, ¿qué variables podrían medirse y controlarse con tecnología? Las respuestas son la base de cualquier programa de producción.
      .row.justify-content-center.mb-0
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 2.
            span El sistema de producción agropecuario como sistema
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t1/img8.png', alt='Diagrama secuencial del sistema de producción agropecuario: las entradas de tierra, agua, semillas, animales, trabajo y capital pasan por procesos de siembra, crianza, manejo, cosecha y poscosecha para generar productos, subproductos y residuos. Los registros e indicadores aportan retroalimentación para decidir y lograr una producción sostenible y planificada.').m-auto

</template>

<script>
export default {
  name: 'Tema1',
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
