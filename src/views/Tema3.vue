<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Presupuesto de producción, seguridad y aspectos ambientales
      p.mb-5 La planeación debe expresarse en cifras y garantizar condiciones seguras para las personas y el ambiente. Este capítulo trata el presupuesto de producción, la seguridad y salud en el trabajo y los aspectos ambientales.
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Presupuesto de producción
      p.mb-5 El presupuesto traduce el plan de producción a dinero. Permite saber, antes de sembrar o de encasetar un lote, cuánto costará producir, cuánto se espera vender y si el negocio será rentable. También es la referencia para controlar el gasto durante el ciclo productivo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto y características del presupuesto
      p.mb-5 Un #[b presupuesto] es la expresión cuantitativa, en unidades monetarias, de los planes de una organización para un periodo determinado. Es anticipado (se elabora antes de ejecutar), cuantificado (usa cifras concretas), periódico (cubre un ciclo, una temporada o un año), flexible (se ajusta ante cambios importantes) y sirve como herramienta de control, porque permite comparar lo planeado con lo ejecutado.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de presupuesto
      p.mb-5 En la producción agropecuaria se usan varios presupuestos que se encadenan entre sí.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 4.
            span Tipos de presupuesto en la empresa agropecuaria
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo
                  th.ajuste-border-tabla.texto-left Contenido
                  th.texto-left Ejemplo
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold De ventas o ingresos
                  td.ajuste-border-tabla.texto-left Cantidades y precios esperados
                  td.texto-left 18 t de tomate a $2.500/kg
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold De producción
                  td.ajuste-border-tabla.texto-left Unidades a producir por periodo
                  td.texto-left Cosechas semanales del invernadero
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold De costos de producción
                  td.ajuste-border-tabla.texto-left Insumos, mano de obra, costos indirectos
                  td.texto-left Costo por hectárea de maíz
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold De gastos de operación
                  td.ajuste-border-tabla.texto-left Administración y ventas
                  td.texto-left Transporte al centro de acopio
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold De inversión
                  td.ajuste-border-tabla.texto-left Compra de activos
                  td.texto-left Instalación de riego automatizado
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold De caja o flujo de efectivo
                  td.ajuste-border-tabla.texto-left Entradas y salidas de dinero por mes
                  td.texto-left Meses sin ingresos antes de la cosecha
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Elaboración del presupuesto
      p.mb-5 Para elaborarlo se parte de la meta de producción y de las fichas técnicas; se calculan las cantidades de cada recurso; se consultan precios actualizados de insumos, jornales y servicios; se agrupan los costos en #[b directos] (insumos y mano de obra que se asignan al producto), #[b indirectos] (depreciación, mantenimiento, energía) y #[b gastos] (administración, ventas); y se contrastan con los ingresos esperados para obtener la utilidad proyectada.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right")
            h5 Ejemplo resuelto
            p.mb-0 Presupuesto simplificado de 1 ha de maíz: semilla $900.000; fertilizantes $2.400.000; agroquímicos $800.000; mano de obra (40 jornales × $70.000) $2.800.000; maquinaria $1.500.000; otros costos $600.000. Costo total: $9.000.000. Con un rendimiento esperado de 6 t y un precio de $1.400.000 por tonelada, el ingreso es $8.400.000: el cultivo daría una pérdida de $600.000. El presupuesto revela a tiempo que debe mejorarse el rendimiento, bajar costos o buscar un mejor precio. Las cifras son ilustrativas y deben actualizarse con precios locales.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img1.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Finalidad y aplicación del presupuesto
      p.mb-5 La #[b finalidad] del presupuesto es apoyar la toma de decisiones, como decidir si una actividad es viable, cuánto crédito se necesita y en qué momento, qué costos deben controlarse con mayor atención y cómo se compara el desempeño real con el planeado. Su aplicación es permanente, ya que durante el ciclo se registran los gastos reales y se calculan las desviaciones (real menos presupuestado); una desviación grande en un rubro indica que algo cambió y exige una revisión.
      .row.justify-content-center.mb-0
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 5.
            span Ruta de elaboración y uso del presupuesto
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t3/img2.png', alt='Ruta de elaboración y uso del presupuesto: definir la meta de área, animales o unidades; calcular cantidades de insumos, jornales y servicios; asignar precios con cotizaciones actualizadas; consolidar costos, gastos, ingresos y utilidad; y comparar los resultados reales con lo presupuestado para tomar decisiones basadas en cifras.').m-auto        
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Seguridad y salud en el trabajo, y aspectos ambientales
      p.mb-5 Planear la producción también implica planear cómo se protege a las personas y al ambiente. Las labores agropecuarias exponen a los trabajadores a agroquímicos, herramientas cortantes, maquinaria, animales, radiación solar y cargas pesadas, y generan impactos sobre el agua, el suelo y la biodiversidad. En Colombia, el Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST) es obligatorio para todos los empleadores (Ministerio del Trabajo, 2015).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Normativa de seguridad y salud en el trabajo
      p.mb-5 El Decreto 1072 de 2015 reúne las normas del sector trabajo e incluye los requisitos del SG-SST, como la política, identificación de peligros, evaluación y valoración de riesgos, medidas de prevención y control, preparación ante emergencias, capacitación e investigación de incidentes (Ministerio del Trabajo, 2015). Las #[b medidas preventivas] siguen una jerarquía en la que primero eliminar el peligro; luego sustituirlo por algo menos peligroso; después aplicar controles de ingeniería (guardas en máquinas, ventilación); luego controles administrativos (procedimientos, señalización, rotación); y, por último, los elementos de protección personal.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Elementos de protección personal
      p.mb-5 Los #[b elementos de protección personal (EPP)] son dispositivos que usa el trabajador para protegerse de un riesgo que no pudo eliminarse por otros medios. Se seleccionan según el peligro, deben ajustarse al usuario, mantenerse limpios y reemplazarse cuando se deterioran.
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 5.
            span Elementos de protección personal en labores agropecuarias
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Parte protegida
                  th.ajuste-border-tabla.texto-left EPP
                  th.texto-left Labor típica
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Vías respiratorias
                  td.ajuste-border-tabla.texto-left Respirador con filtro para vapores orgánicos
                  td.texto-left Aplicación de agroquímicos
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Ojos y cara
                  td.ajuste-border-tabla.texto-left Gafas de seguridad, careta
                  td.texto-left Preparación de mezclas, guadañado
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Manos
                  td.ajuste-border-tabla.texto-left Guantes de nitrilo, de carnaza
                  td.texto-left Manejo de químicos, poda
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cuerpo
                  td.ajuste-border-tabla.texto-left Traje impermeable, overol
                  td.texto-left Fumigación, lavado de equipos
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Pies
                  td.ajuste-border-tabla.texto-left Botas de caucho con puntera
                  td.texto-left Trabajo en campo y corrales
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Oídos
                  td.ajuste-border-tabla.texto-left Protectores auditivos
                  td.texto-left Operación de guadaña o tractor
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Cabeza
                  td.ajuste-border-tabla.texto-left Casco, sombrero de ala ancha
                  td.texto-left Cosecha en altura, exposición solar
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Equipos y elementos de emergencia
      .caja-1.color-1(data-aos="zoom-in").mb-5
        p.mb-0 Los #[b equipos de emergencia] permiten responder ante un accidente o evento, como extintores del tipo adecuado según la clase de fuego, botiquín de primeros auxilios, ducha y lavaojos en zonas de mezcla de agroquímicos, kit para control de derrames, camilla y señalización de rutas de evacuación. Su método de empleo debe conocerse antes de necesitarlo, por lo que se capacita al personal, se ubican en lugares accesibles y señalizados, se inspeccionan periódicamente y se practican simulacros.
      p.mb-5 Los equipos y elementos de emergencia de una unidad productiva, su uso y su verificación son los siguientes.
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img3.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Extintor
                    p.mb-0.text-center Se usa para controlar un conato de incendio según su clase. Se verifica carga vigente y manómetro en verde.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Botiquín
                    p.mb-0.text-center Se usa para atender lesiones leves. Se verifica elementos completos y no vencidos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Lavaojos y ducha
                    p.mb-0.text-center Se usa para retirar químicos de ojos y piel. Se verifica funcionamiento y agua limpia.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Kit antiderrames
                    p.mb-0.text-center Se usa para contener derrames de agroquímicos. Se verifica material absorbente completo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Camilla
                    p.mb-0.text-center Se usa para trasladar a un lesionado. Se verifica buen estado y ubicación señalizada.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Matriz de compatibilidad y protocolo de seguridad
      p.mb-5 La #[b matriz de compatibilidad] es una tabla que indica qué sustancias químicas pueden almacenarse juntas y cuáles deben separarse, según los peligros que identifican sus pictogramas. Colombia adoptó el #[b Sistema Globalmente Armonizado (SGA]) de clasificación y etiquetado de productos químicos, que unifica pictogramas, palabras de advertencia y fichas de datos de seguridad (Ministerio del Trabajo, 2018).
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 6.
            span Ejemplo simplificado de matriz de compatibilidad
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Grupo
                  th.ajuste-border-tabla.texto-left Inflamables
                  th.ajuste-border-tabla.texto-left Oxidantes
                  th.texto-left Tóxicos
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Inflamables
                  td.ajuste-border-tabla.texto-left Compatible
                  td.ajuste-border-tabla.texto-left Separar
                  td.texto-left Precaución
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Oxidantes
                  td.ajuste-border-tabla.texto-left Separar
                  td.ajuste-border-tabla.texto-left Compatible
                  td.texto-left Precaución
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tóxicos
                  td.ajuste-border-tabla.texto-left Precaución
                  td.ajuste-border-tabla.texto-left Precaución
                  td.texto-left Compatible
      p.mb-5 Un #[b protocolo de seguridad] es el documento que describe paso a paso cómo realizar una actividad de riesgo de manera segura, es decir, qué EPP usar, qué verificar antes de iniciar, qué hacer en caso de emergencia y quién es responsable. Ejemplos son el protocolo de aplicación de agroquímicos y el de bloqueo de energía antes de intervenir un tablero o una bomba.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Aspectos ambientales: concepto, características y clases
      p.mb-5 Un #[b aspecto ambiental] es un elemento de las actividades de una organización que interactúa con el ambiente, como el consumo de agua, la generación de residuos o la emisión de gases; el impacto ambiental es el cambio que produce, positivo o negativo. Los aspectos se clasifican según el contexto productivo y social, como el consumo de recursos (agua, energía, suelo), generación de residuos sólidos (envases de agroquímicos, plásticos), vertimientos (aguas de lavado, lixiviados), emisiones (gases de fermentación entérica, quemas) y efectos sobre la biodiversidad (tala, fragmentación).
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Problemática ambiental asociada y normativa
      p.mb-5 Entre los problemas ambientales ligados a la producción agropecuaria en Colombia se encuentran la deforestación para ampliar la frontera agrícola, la erosión y compactación del suelo, la contaminación del agua por fertilizantes y plaguicidas, y el mal manejo de envases de agroquímicos. La #[b Ley 99 de 1993] creó el Ministerio de Ambiente y organizó el Sistema Nacional Ambiental, con las corporaciones autónomas regionales como autoridades que otorgan permisos de uso de recursos, como las concesiones de agua (Congreso de Colombia, 1993). La certificación en BPA incluye también requisitos de manejo ambiental en el predio (ICA, 2020).
      .row.justify-content-center.mb-0
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 6.
            span Seguridad, salud y ambiente en la planeación de la producción
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t3/img9.png', alt='Esquema de producción segura y sostenible con cuatro componentes: normativa de seguridad y salud en el trabajo, con Decreto 1072, SG-SST y jerarquía de controles; protección, con EPP, protocolos y matriz de compatibilidad; emergencias, con extintores, botiquín, lavaojos y simulacros; y ambiente, con aspectos, impactos y Ley 99 de 1993.').m-auto  

</template>

<script>
export default {
  name: 'Tema3',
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
