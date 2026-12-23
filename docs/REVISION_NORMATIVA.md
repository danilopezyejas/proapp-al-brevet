# Revisión documental del banco de preguntas (23/12/2026)

El banco de 100 preguntas de práctica no es un examen oficial ni una certificación de la PNN. La revisión se realizó a partir de las fuentes públicas disponibles a esa fecha. Cada pregunta en `src/questions.ts` conserva su identificador, incluye tres distractores específicos y al menos un enlace y referencia de consulta, visibles después de responder. Las referencias técnicas de otros países se usan únicamente para conceptos y buenas prácticas, no como exigencias normativas uruguayas.

## Fuentes principales

- [RIPPA — SOHMA, 4.ª ed. (2011)](https://www.armada.mil.uy/page/page_156/rippa_2011.pdf). Contiene enmiendas hasta 2007. [OMI, reseña del convenio](https://www.imo.org/es/about/conventions/pages/colreg.aspx): la enmienda de 2013 incorpora la auditoría de las Partes (no cambia las reglas de maniobra, luces y señales incluidas aquí). El reglamento fue incorporado por Ley 14.901 y las enmiendas iniciales por Ley 16.027.
- [Resolución OMI A.736(18)](https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.736%2818%29.pdf): retira la alternativa de canasto de pesca.
- [Disposición Marítima 165, numeral 10](https://dirme.armada.mil.uy/ContenidosPDFs/Prena/Dirme/disposiciones_maritimas/dismar_165.pdf): zonas de habilitación de las embarcaciones; [índice oficial de disposiciones](https://dirme.armada.mil.uy/index.php/marco-juridico/disposiciones-maritimas).
- [Decreto 386/989, arts. 71 a 73](https://impo.com.uy/bases/decretos-reglamento/386-1989): permiso del patrón y zonas. La descripción de zona B de dicho decreto, relativa al permiso, no enumera el Río Uruguay como hace la DM 165 para habilitación de embarcaciones. La [ficha del trámite de brevet](https://www.gub.uy/tramites/solicitud-brevet-deportivo-clases-b-c-d) presenta una discrepancia en la mención del Río de la Plata superior para C; se utiliza el texto expreso del decreto y la DM 165 (20 MN en Río de la Plata superior y Río Uruguay; 15 MN en Río de la Plata inferior y Atlántico). Consultar a PNN ante casos concretos de habilitación.
- [Circular DIRME 013/2016, Anexos Charlie y Eco](https://dirme.armada.mil.uy/ContenidosPDFs/Prena/Dirme/circulares/circular_013_2016.pdf): equipamiento por zona y certificados de navegabilidad. [Índice de circulares](https://dirme.armada.mil.uy/index.php/marco-juridico/circulares). La circular 001/2026 regula la aprobación de equipos; no se presume que un equipo concreto esté homologado solo por su tipo.
- [Trámite de entrada y despacho, gub.uy](https://www.gub.uy/tramites/solicitud-entrada-despacho-embarcaciones-deportivas-trafico-pesca-artesanal): vías y requisitos. La lista de la pregunta 93 es no exhaustiva y depende del viaje.
- [Digesto CARU, Res. 28/19, Libro II, Título I](https://www.caru.org.uy/web/pdfs_publicaciones/DIGESTO/DIGESTO%20SOBRE%20EL%20USO%20Y%20APROVECHAMIENTO%20DEL%20RIO%20URUGUAY%20APROBADO%20POR%20RESOLUCION%20CARU%20NRO%2028-19%20DE%205-12-2019.pdf): reglas específicas del canal principal (arts. 3–11 y 23), complementarias al RIPPA.
- [IALA R1001 ed. 2.0 (2023)](https://www.iala.int/product/r1001-el-sistema-de-balizamiento-maritimo-iala/) y [R0110](https://www.iala.int/product/r0110-e-110-apariencia-de-las-luces-en-aton/?download=true): marcas y ritmos de luces. Uruguay utiliza región B, según SOHMA.
- Meteorología: INUMET y NOAA/NWS. Fondeo: guías de marinería USCG. Incendios: Circular DIRME 013/16 y Dirección Nacional de Bomberos (homologación de agentes, 2025; recomendaciones). Unidades: NIST.

## Cobertura por ID

| Preguntas | Referencia |
|---|---|
| 1–5 | RIPPA 21 |
| 6–7 | RIPPA 22 |
| 8–12 | RIPPA 21 y 24 |
| 13–14 | RIPPA 25 |
| 15–18 | RIPPA 26 |
| 19–20 | RIPPA 27 |
| 21–25 | RIPPA 30 (exenciones y límites) |
| 26–27 | RIPPA 32 |
| 28–38 | RIPPA 9 y 34 |
| 39–41 | RIPPA 33 y 35 |
| 42–45 | RIPPA 6–8 |
| 46–49 | RIPPA 9, 11, 13, 18; CARU, arts. 3, 5, 7 |
| 50–54 | RIPPA 9, 12, 13; CARU art. 11 |
| 55–63 | RIPPA 13–15 y 18 |
| 64 | RIPPA 5, 19, 35; CARU art. 23(e) |
| 65–69 | IALA R1001 y R0110; adopción de región B por Uruguay |
| 70–72 | SOHMA, OMI A.893(21), PNN (despacho), RIPPA 6 |
| 73–78 | Buenas prácticas de fondeo (no una obligación universal del RIPPA) |
| 79–85 | Meteorología, INUMET y NOAA/NWS |
| 86–91 | Clasificación UNIT citada por Bomberos, recomendaciones de seguridad, DIRME |
| 92–95 | PNN, trámite de despacho, DM 165 y Decreto 386/989 |
| 96, 100 | NIST, unidades |
| 97, 99 | Circular DIRME 013/16; uso del espejo como técnica de rescate |
| 98 | RIPPA, Regla 37, Anexo IV(3)(a) |

## Cambios de enfoque

- Se reformularon enunciados abiertos o ambiguos para precisar eslora, tipo de buque, condición de navegación y alcance de la regla.
- El ID 17 pasa a una pregunta sobre artes de pesca extendidas para evitar duplicar el ID 16, una vez eliminada la alternativa del canasto.
- El ID 49 pregunta por la norma particular del Río Uruguay. Distintas situaciones de maniobra conservan su referencia internacional.
- El ID 74 evalúa un cálculo de longitud de línea con una relación dada, sin presentar 3:1 o 5:1 como fórmula universal.
- El ID 83 evalúa brisa térmica en lugar de una rotación local fija no corroborada.
- La pregunta sobre la lona naranja (98) sigue el Anexo IV y no afirma un requisito universal de llevar una cruz de tela.
- Las fuentes y notas aparecen una vez contestada la pregunta, no antes.

## Verificación técnica

Ejecutar con Node 24 (o Node con soporte nativo de eliminación de tipos TypeScript):

```sh
npm ci
npm test
npm run build
npm run lint
```

Las pruebas automatizadas detectan opciones duplicadas, fuentes ausentes y pérdida de preguntas durante el barajado; incluyen regresiones para hechos corregidos. No sustituyen la revisión normativa ni la evaluación de especialistas. No se dispone de un banco oficial público de preguntas actualizado certificado por PNN; consultar también avisos a navegantes, disposiciones locales y las restricciones aplicables al puerto y a la embarcación.
