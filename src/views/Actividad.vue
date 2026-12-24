<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de planeación y mejora de la producción agropecuaria',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión de los conceptos de empresa, sistemas de producción, planeación de recursos, inventarios, presupuesto, seguridad, talento humano, productividad, mercadeo, programa de producción y mejora continua.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué criterio usa el Decreto 957 de 2019 para clasificar el tamaño empresarial?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Los ingresos por actividades ordinarias en UVT, diferenciados por sector.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El número de hectáreas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La antigüedad de la empresa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de productos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿A qué nivel de procesos pertenece el protocolo de cosecha y selección de fruta?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Estratégico.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Misional.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'De apoyo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Administrativo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Qué caracteriza a un sistema de producción intensivo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Bajo uso de insumos por unidad de área.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ausencia de tecnología.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Alto uso de insumos, tecnología y mano de obra.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Solo producción animal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Cuál es el primer paso del proceso de planeación de recursos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Programar compras.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Hacer seguimiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Identificar faltantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Definir las metas de producción.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué criterio de rotación indica que lo primero en entrar es lo primero en salir?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'PEPS.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'ABC.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'UEPS.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Justo a tiempo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            'En la clasificación ABC, ¿qué caracteriza a los artículos de clase A?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Son muchos y de bajo valor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Son pocos y concentran la mayor parte del valor de uso.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'No requieren control.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Siempre son repuestos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué presupuesto registra las entradas y salidas de dinero por mes?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'De ventas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'De inversión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'De caja o flujo de efectivo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'De producción.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué medida ocupa el último lugar en la jerarquía de controles del SG-SST?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Eliminar el peligro.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Sustituirlo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Controles de ingeniería.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Elementos de protección personal.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Para qué sirve una matriz de compatibilidad?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Para saber qué sustancias químicas pueden almacenarse juntas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Para calcular el presupuesto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Para programar la cosecha.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para evaluar al personal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué modalidad de vinculación dura lo que dura la labor?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Término indefinido.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Obra o labor.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Prestación de servicios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Aprendizaje.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Qué norma modificó recientemente el Código Sustantivo del Trabajo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ley 99 de 1993.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Decreto 1072 de 2015.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ley 2466 de 2025.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Decreto 957 de 2019.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Cómo se define la productividad?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ingresos menos costos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Producción programada sobre producción real.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Número de trabajadores por hectárea.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Relación entre la producción obtenida y los recursos utilizados.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Se programaron 20 t y se cosecharon 18 t. ¿Cuál fue la eficacia?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '90 %.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '111 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '80 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '18 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué mide la eficiencia?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El grado de cumplimiento de las metas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El grado en que se optimizan los recursos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El precio de venta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La satisfacción del cliente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué estrategia de mercadeo atiende un segmento específico, como restaurantes que compran hortalizas hidropónicas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Liderazgo en costos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Penetración.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Enfoque o nicho.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Desarrollo de mercado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Cuáles son los componentes de la mezcla de mercadeo (4P)?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Personas, procesos, planta y presupuesto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Planeación, producción, pago y publicidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Precio, proveedores, pedidos y plazos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Producto, precio, plaza y promoción.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Qué herramienta programa y sigue las actividades del ciclo de cultivo en el tiempo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El diagrama de Gantt.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El diagrama de Pareto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El gráfico de control.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La matriz de compatibilidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué comprueba la verificación del programa de producción?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que sea útil para el mercado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que se haya construido correctamente, con cálculos bien hechos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Que el personal esté contratado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que los precios hayan subido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Qué tipo de oportunidad de mejora surge ante un problema potencial?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Correctiva.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'De innovación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Preventiva.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Reactiva.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto: '¿Qué se busca al identificar la causa raíz de un problema?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Corregir solo el síntoma.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Asignar responsables.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aumentar el inventario.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Eliminar el origen para que el problema no se repita.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
