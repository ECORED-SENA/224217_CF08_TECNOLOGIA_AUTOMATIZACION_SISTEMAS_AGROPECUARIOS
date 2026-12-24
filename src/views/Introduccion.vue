<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p Sembrar en la fecha correcta, tener el fertilizante en bodega antes de que se necesite, contar con personal suficiente en la cosecha y saber de antemano si el ciclo será rentable no depende de la suerte, sino de una buena planeación. En los sistemas agropecuarios, donde los ciclos biológicos, el clima y los precios imponen condiciones difíciles de controlar, planear la producción es lo que permite pasar de reaccionar ante los problemas a anticiparlos, y convertir una finca en una empresa organizada, productiva y sostenible.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 Este componente reúne los conceptos y principios necesarios para programar la producción agropecuaria. Parte de la empresa y los sistemas de producción, continúa con la planeación de recursos, los inventarios, el presupuesto, la seguridad y salud en el trabajo y los aspectos ambientales; aborda luego el talento humano, los índices de productividad y las estrategias de mercadeo; y cierra con el programa de producción, las herramientas de análisis y la mejora y ajuste del programa a partir de sus resultados.
          p.mb-0 Estos saberes son útiles para quien administra una unidad productiva, para quien la asesora y para quien integra tecnologías de automatización en el campo, porque un sistema de riego automatizado, un sensor o un controlador solo generan valor cuando forman parte de un programa de producción bien planeado, con recursos disponibles, personas capacitadas, costos controlados e indicadores que revelan si las metas se cumplen o si es necesario ajustar el rumbo a tiempo. Cada concepto se acompaña de ejemplos resueltos con cifras del contexto colombiano y tablas de síntesis.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 500px").m-auto

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
