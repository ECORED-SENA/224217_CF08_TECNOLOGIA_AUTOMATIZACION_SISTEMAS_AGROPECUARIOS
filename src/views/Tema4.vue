<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Talento humano e índice de productividad
      p.mb-5 Las personas y la forma de medir sus resultados son centrales en la planeación. Este capítulo desarrolla la gestión del talento humano y los índices de productividad.
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Talento humano
      p.mb-5 Las personas son el recurso que pone en marcha todos los demás. Un programa de producción bien planeado fracasa si no hay quién lo ejecute con las competencias necesarias, en el momento oportuno y en condiciones laborales justas. Gestionar el talento humano en el campo tiene retos particulares, como la estacionalidad de la demanda de mano de obra, dispersión geográfica e informalidad.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Definición, tipos y alcance del talento humano
      p.mb-5 El #[b talento humano] es el conjunto de conocimientos, habilidades, actitudes y experiencia que aportan las personas a una organización. Su gestión abarca atraer, seleccionar, vincular, formar, evaluar, retener y cuidar a los trabajadores (Chiavenato, 2011). Según su función, el personal de una empresa agropecuaria puede ser directivo, administrativo, técnico (técnico de riego, veterinario, agrónomo) u operativo (operarios de campo, ordeñadores, recolectores); y según su permanencia, fijo o temporal.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Características del talento humano en el sector agropecuario
      p.mb-5 El trabajo rural tiene rasgos que la planeación debe considerar, como la alta demanda de mano de obra en picos de cosecha; labores al aire libre con exposición al clima; necesidad de habilidades prácticas cada vez más ligadas a la tecnología (manejo de controladores, lectura de sensores, aplicaciones móviles); y un mercado laboral en el que conviven formas formales e informales de vinculación.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Mercado laboral, reclutamiento y selección
      .caja-1.color-2(data-aos="zoom-in").mb-5
        p.mb-0 El #[b mercado laboral] es el espacio en el que se encuentran la oferta de trabajo (personas que buscan empleo) y la demanda (empresas que requieren personal). En zonas rurales es reducido y estacional, lo que obliga a anticipar las necesidades de contratación. El #[b reclutamiento] consiste en atraer candidatos por medios internos (promoción, referidos) o externos (bolsas de empleo, agencias públicas, redes sociales). La #[b selección] compara a los candidatos con el perfil del cargo mediante revisión de hojas de vida, entrevistas, pruebas prácticas y verificación de referencias (Chiavenato, 2011).
      p.mb-5 El reclutamiento y la selección del personal siguen esta secuencia.
      .bg-1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Definición del perfil
                    p.mb-0 Permite precisar funciones y competencias. Por ejemplo, operario con manejo de fertirriego.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img1.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img2.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Reclutamiento
                    p.mb-0 Permite atraer candidatos. Por ejemplo, publicar la vacante en la bolsa de empleo.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Preselección
                    p.mb-0 Permite filtrar hojas de vida. Por ejemplo, verificar experiencia en invernadero.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img3.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img4.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Pruebas y entrevista
                    p.mb-0 Permite evaluar competencias. Por ejemplo, prueba práctica de calibración de goteros.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Vinculación e inducción
                    p.mb-0 Permite formalizar e integrar. Por ejemplo, contrato, afiliaciones e inducción en SST.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img5.png', alt='' style="width: 300px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Evaluación y estrategias de gestión
      p.mb-5 La #[b evaluación del desempeño] compara lo que el trabajador logra con lo esperado para su cargo, con el fin de reconocer logros, identificar necesidades de capacitación y tomar decisiones sobre promoción o ajustes. Las #[b estrategias] de gestión del talento humano incluyen la capacitación continua, los incentivos por productividad, la rotación de tareas para desarrollar polivalencia, el bienestar laboral y la construcción de un buen clima de trabajo, que ayudan a retener al personal capacitado.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Responsabilidades, obligaciones y legislación laboral
      p.mb-5 A continuación, se presenta un pódcast sobre las obligaciones recíprocas de empleadores y trabajadores y el marco legal que regula la relación laboral en las unidades productivas agropecuarias.
      .row.align-items-center.m-0.mb-5
        .col-xl
          .row.align-items-center.justify-content-center.caja-3(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t4/img6.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Obligaciones de empleadores y trabajadores en el sector agropecuario&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t4/img7.png" style="max-width: 510px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de vinculación
      .caja-1(data-aos="zoom-in").mb-5
        p.mb-0 La #[b vinculación] es la forma jurídica mediante la cual una persona presta sus servicios. El contrato de trabajo puede ser a término indefinido, a término fijo, por obra o labor, o de aprendizaje, entre otros; existen además vinculaciones no laborales, como el contrato de prestación de servicios, que no implica subordinación. Elegir la vinculación correcta según la naturaleza de la labor evita riesgos legales para la empresa y protege los derechos del trabajador (Presidencia de la República, 1950).
      p.mb-5 Las modalidades de vinculación del personal y su uso típico se explican a continuación.
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img8.png", alt="" style="width: 350px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Término indefinido").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Sin fecha de terminación pactada. Por ejemplo, administrador de finca, técnico de riego.
            .row(titulo="Término fijo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Con fecha de terminación por escrito. Por ejemplo, refuerzo en temporada de siembra.
            .row(titulo="Obra o labor").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Dura lo que dura la labor. Por ejemplo, cosecha de un lote específico.
            .row(titulo="Aprendizaje").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Formación teórico-práctica. Por ejemplo, aprendiz en etapa productiva.
            .row(titulo="Prestación de servicios").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Relación civil, sin subordinación. Por ejemplo, asesoría técnica externa.
      .row.justify-content-center.mb-0
        .col-xl-6
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 7.
            span Ciclo de gestión del talento humano
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t4/img9.png', alt='Ciclo de gestión del talento humano: planear las necesidades de personal por temporada; reclutar y seleccionar candidatos; vincular mediante contrato legal e inducción; desarrollar mediante capacitación y bienestar; y evaluar el desempeño y brindar retroalimentación. Las cinco etapas se conectan alrededor del talento humano.').m-auto  
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Índice de productividad
      p.mb-5 Medir es la única forma de saber si un programa de producción funciona. Los índices de productividad permiten comparar resultados entre lotes, temporadas o fincas, identificar dónde se desperdician recursos y fijar metas realistas de mejora.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Concepto y características de la productividad
      p.mb-5 La #[b productividad] es la relación entre lo que se produce y los recursos utilizados para producirlo, según la expresión productividad = producción obtenida / recursos empleados (Heizer y Render, 2014). Un índice de productividad es cuantitativo, comparable en el tiempo, específico (se refiere a un recurso o proceso) y orientado a la acción, porque debe servir para tomar decisiones.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de productividad
      p.mb-5 La #[b productividad parcial] relaciona la producción con un solo recurso (kilogramos por hectárea, litros de leche por vaca, kilogramos por jornal). La productividad multifactorial la relaciona con varios recursos expresados en dinero. La productividad total considera todos los recursos. En la práctica agropecuaria, las parciales son las más usadas por su facilidad de cálculo.
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 7.
            span Índices de productividad parcial en sistemas agropecuarios
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Índice
                  th.ajuste-border-tabla.texto-left Fórmula
                  th.texto-left Unidad
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Rendimiento por área
                  td.ajuste-border-tabla.texto-left Producción / área cosechada
                  td.texto-left kg/ha
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Productividad de mano de obra
                  td.ajuste-border-tabla.texto-left Producción / jornales empleados
                  td.texto-left kg/jornal
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Eficiencia de uso del agua
                  td.ajuste-border-tabla.texto-left Producción / volumen de agua aplicado
                  td.texto-left kg/m³
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Conversión alimenticia
                  td.ajuste-border-tabla.texto-left Alimento consumido / peso ganado
                  td.texto-left kg alimento/kg carne
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Producción por animal
                  td.ajuste-border-tabla.texto-left Producción total / número de animales
                  td.texto-left L/vaca/día
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Eficiencia y eficacia
      p.mb-5 La #[b eficacia] es el grado en que se alcanzan las metas: se calcula como resultado logrado / resultado programado × 100. La eficiencia es el grado en que se optimizan los recursos y se calcula como recursos programados / recursos utilizados × 100, o como el costo planeado frente al real. La efectividad combina ambas, es decir, lograr las metas con el uso adecuado de los recursos. Un lote puede ser eficaz (cumplió la meta de cosecha) pero ineficiente (gastó más agua y jornales de lo previsto).
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img10.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Se programó cosechar 20 t de tomate con 250 jornales y se cosecharon 18 t con 300 jornales. Eficacia = 18 / 20 × 100 = 90 %. Eficiencia en mano de obra = 250 / 300 × 100 ≈ 83 %. Productividad planeada = 20.000 / 250 = 80 kg/jornal; real = 18.000 / 300 = 60 kg/jornal. La productividad cayó un 25 %, lo que justifica analizar las causas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Indicadores de eficiencia y de eficacia
      p.mb-5 Un #[b indicador] es una expresión cuantitativa que permite medir el comportamiento de una variable y compararla con una meta. Para que sea útil debe tener nombre, fórmula, unidad, meta, frecuencia de medición, fuente de datos y responsable. Los #[b indicadores de eficacia] miden cumplimiento (porcentaje de labores ejecutadas a tiempo, porcentaje de producción de primera calidad); los indicadores de eficiencia miden uso de recursos (costo por kilogramo, consumo de energía por lote, horas de máquina por hectárea).
      .row.justify-content-center.mb-5
        .col-xl-8
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 8.
            span Ficha técnica de un indicador
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Elemento
                  th.texto-left Ejemplo diligenciado
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Nombre
                  td.texto-left Cumplimiento del programa de riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fórmula
                  td.texto-left Riegos ejecutados / riegos programados × 100
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Tipo
                  td.texto-left Eficacia
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Meta
                  td.texto-left ≥ 95 % mensual
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fuente
                  td.texto-left Registro del controlador de riego
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                  td.texto-left Técnico de riego
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Factores de influencia, medición y retroalimentación
      p.mb-5 La productividad depende de #[b factores internos] (calidad de la semilla o genética, estado de los equipos, capacitación del personal, organización del trabajo) y externos (clima, precios de insumos, plagas, políticas públicas). La medición requiere registros confiables, como planillas de campo, datos de sensores y controladores, y software de gestión. La retroalimentación consiste en devolver los resultados a quienes ejecutan el trabajo, analizar juntos las desviaciones y acordar ajustes; sin ella, medir no genera mejora.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img1.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Limitaciones de los índices de productividad
      p.mb-5 Los índices tienen límites. Un índice aislado puede ser engañoso; por ejemplo, aumentar el rendimiento por hectárea con exceso de fertilizante puede elevar los costos y dañar el suelo. Algunos factores, como la calidad del producto o el bienestar del personal, son difíciles de cuantificar. Además, los datos incompletos o mal registrados producen conclusiones erróneas. Por eso conviene usar un conjunto equilibrado de indicadores y analizarlos siempre en contexto.
      .row.justify-content-center.mb-0
        .col-xl-6
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Figura 8.
            span Ciclo de medición de la productividad
          figure(data-aos="zoom-in")
            img(src='@/assets/curso/temas/t4/img11.png', alt='Ciclo de medición de la productividad en cinco etapas: definir indicador, fórmula y meta; registrar datos de campo y sensores; calcular eficiencia, eficacia y productividad; analizar desviaciones y factores de influencia; y retroalimentar mediante la comunicación de resultados y los ajustes correspondientes.').m-auto  

</template>

<script>
import audio1 from '@/assets/curso/temas/t4/audios/audio-ej.mp3'
export default {
  name: 'Tema4',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
