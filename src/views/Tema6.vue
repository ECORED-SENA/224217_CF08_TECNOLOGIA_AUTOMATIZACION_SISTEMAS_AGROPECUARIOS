<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 6
        h1 Mejora y ajuste del programa de producción
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 Todo programa de producción debe revisarse y mejorarse a partir de sus resultados. Este capítulo presenta las oportunidades de mejora, el análisis de causas, las acciones de mejora y el ajuste del programa.
          p.mb-0 Ningún programa se cumple exactamente como se planeó. Una lluvia fuera de temporada, una plaga, la falla de un equipo o un cambio en el precio obligan a revisar lo previsto. La mejora continua convierte esas desviaciones en oportunidades para aprender y hacer mejor las cosas en el siguiente ciclo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t6/img1.png', alt='' style="max-width: 500px").m-auto
      #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.1 Oportunidades de mejora: concepto, tipos y características
      p Una #[b oportunidad de mejora] es una situación en la que existe una diferencia entre el desempeño actual y el deseado, o en la que es posible hacer algo mejor, aunque no haya un problema evidente. Pueden ser correctivas (responden a un problema ya ocurrido), preventivas (evitan un problema potencial) o de innovación (introducen una práctica o tecnología nueva). Una buena oportunidad de mejora es concreta, medible, está relacionada con los objetivos de la empresa y es viable con los recursos disponibles.
      p.mb-5 Las oportunidades de mejora se clasifican según el momento en que surgen.
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Correctiva")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img2.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Correctiva
              p.mb-0 Surge después de un problema ocurrido. Por ejemplo, reparar goteros obstruidos y corregir su causa.
        .py-3.py-md-4(titulo="Preventiva")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img3.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Preventiva
              p.mb-0 Surge ante un problema potencial. Por ejemplo, instalar alerta de nivel bajo en el tanque.
        .py-3.py-md-4(titulo="De innovación")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t6/img4.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 De innovación
              p.mb-0 Surge al incorporar algo nuevo. Por ejemplo, programar el riego según sensores de humedad.
      Separador
      #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.2 Análisis crítico, revisión e identificación de problemas
      p.mb-0 El #[b análisis crítico] examina el programa sin dar nada por sentado, preguntando por qué se hace cada actividad y si podría hacerse mejor. La revisión directa en campo, junto con los registros y los datos de los sensores, permite detectar lo que no aparece en los informes. La identificación de problemas exige describirlos con precisión, es decir, qué ocurre, dónde, cuándo, con qué frecuencia y con qué impacto. "El riego falla" es vago; "el sector 3 recibió un 30 % menos de agua durante las dos últimas semanas por obstrucción de goteros" es un problema bien identificado.
      Separador
      #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.3 Priorización y análisis de causa raíz
      p.mb-5 Como los recursos son limitados, las oportunidades se priorizan según su impacto, su urgencia y la facilidad para resolverlas; el diagrama de Pareto ayuda a concentrarse en las pocas causas que generan la mayor parte de los problemas. El análisis de causa raíz busca el origen real del problema y no solo sus síntomas. Dos herramientas frecuentes son el diagrama de causa-efecto o de Ishikawa, que organiza las causas posibles en categorías (métodos, mano de obra, materiales, maquinaria, medición y medio ambiente), y la técnica de los cinco porqués, que pregunta sucesivamente por qué ocurre algo hasta llegar a la causa de fondo.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t6/img5.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Problema: baja producción del sector 3. ¿Por qué? Recibió menos agua. ¿Por qué? Los goteros estaban obstruidos. ¿Por qué? El filtro no retuvo sedimentos. ¿Por qué? No se limpiaba desde hacía dos meses. ¿Por qué? El mantenimiento del filtro no estaba en el programa de producción. Causa raíz: falta de una actividad de mantenimiento programada. Acción: incluir la limpieza semanal del filtro en el programa y agregar un sensor de presión diferencial que alerte sobre su saturación.
      Separador
      #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.4 Diseño y tipos de acciones de mejora
      p.mb-5 Las #[b acciones de mejora] son las medidas concretas que eliminan la causa raíz o aprovechan una oportunidad. Se diseñan con claridad sobre qué se hará, quién, cuándo, con qué recursos y cómo se medirá el resultado. La creatividad e innovación permiten encontrar soluciones distintas a las habituales, y la gestión de recursos asegura que la acción sea viable.
      .row.justify-content-center.mb-0
        .col-xl-6
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 11.
            span Plan de acción de mejora diligenciado
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Elemento
                  th.texto-left Ejemplo
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Problema
                  td.texto-left Obstrucción de goteros en el sector 3
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Causa raíz
                  td.texto-left Mantenimiento del filtro no programado
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Acción
                  td.texto-left Limpieza semanal del filtro y sensor de presión diferencial
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                  td.texto-left Correctiva y preventiva
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Responsable y fecha
                  td.texto-left Técnico de riego, desde la semana 10
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Indicador de seguimiento
                  td.texto-left Caudal por gotero ≥ 95 % del nominal
      Separador
      #t_6_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.5 Ajuste del programa: flexibilidad, capacidad y reprogramación
      p.mb-0 El #[b ajuste del programa de producción] es la modificación planificada de actividades, fechas, cantidades o recursos para responder a cambios o a los resultados de la validación. Requiere flexibilidad, entendida como la capacidad de cambiar sin perder el control. La planificación de la capacidad verifica que, después del ajuste, la empresa pueda cumplir con el personal, los equipos y el área disponibles. La reprogramación de actividades mueve tareas en el cronograma, por ejemplo, adelantar una cosecha ante un pronóstico de lluvias fuertes, y la optimización de recursos reasigna personal, agua o maquinaria donde más se necesitan.
      Separador
      #t_6_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.6 Análisis de costos, riesgos y contingencias
      p.mb-5 Todo ajuste tiene un costo que debe analizarse: horas extra, insumos adicionales o pérdida de producción. La gestión de riesgos identifica eventos que podrían afectar el programa (heladas, sequías, plagas, fallas eléctricas, caída de precios), estima su probabilidad e impacto y define respuestas. La planificación de contingencias prepara de antemano alternativas para los riesgos más importantes, como una motobomba de respaldo o un comprador alternativo. La evaluación de riesgos y oportunidades considera también los efectos positivos que puede traer un cambio.
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 12.
            span Matriz simplificada de riesgos del programa de producción
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Riesgo
                  th.ajuste-border-tabla.texto-left Probabilidad
                  th.ajuste-border-tabla.texto-left Impacto
                  th.texto-left Contingencia
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Corte de energía prolongado
                  td.ajuste-border-tabla.texto-left Media
                  td.ajuste-border-tabla.texto-left Alto
                  td.texto-left Planta eléctrica o banco de baterías solar
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Sequía
                  td.ajuste-border-tabla.texto-left Alta
                  td.ajuste-border-tabla.texto-left Alto
                  td.texto-left Reservorio y programación de riego deficitario
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Brote de plaga
                  td.ajuste-border-tabla.texto-left Media
                  td.ajuste-border-tabla.texto-left Medio
                  td.texto-left Monitoreo semanal y plan de manejo integrado
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Caída de precio
                  td.ajuste-border-tabla.texto-left Media
                  td.ajuste-border-tabla.texto-left Alto
                  td.texto-left Contratos con comprador fijo
      Separador
      #t_6_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 6.7 Seguimiento, evaluación de impacto y aprendizaje organizacional
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t6/img6.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 El #[b seguimiento y control] verifica que las acciones de mejora y los ajustes se ejecuten como se planearon, mediante los indicadores definidos. La #[b evaluación de impacto] mide si la acción produjo el efecto esperado y si generó efectos no previstos. La #[b comunicación efectiva] mantiene informadas a todas las personas involucradas, porque un ajuste que no se comunica no se aplica.
          p.mb-0 La mejora continua también es un asunto de personas y cultura. La #[b gestión del cambio] prepara al equipo para adoptar nuevas prácticas; la resiliencia es la capacidad de recuperarse de eventos adversos y seguir operando; la autoevaluación y el aprendizaje organizacional consisten en documentar lo aprendido en cada ciclo para que la experiencia no se pierda, y la adaptabilidad asegura que la empresa siga respondiendo a un entorno cambiante. El ciclo #[b PHVA] (planear, hacer, verificar, actuar) resume esta lógica de mejora permanente.
      .row.justify-content-center.mb-0
        .col-xl-6
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 11.
            span Ciclo de mejora continua del programa de producción
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t6/img7.png', alt='Ciclo PHVA de mejora continua del programa de producción: planear mediante la identificación y priorización de oportunidades y el análisis de causas; hacer mediante acciones de mejora y ajustes; verificar mediante seguimiento, indicadores y evaluación de impacto; y actuar mediante la estandarización de lo que funcionó y el aprendizaje.').m-auto  

</template>

<script>
export default {
  name: 'Tema6',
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
