import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categoria = z.enum(['juegos', 'jugar', 'comprar', 'configurar', 'accesorios', 'soporte']);

// Guías: una página Markdown = una guía. `fuentes` con al menos una entrada es la
// defensa contra contenido fabricado: una guía que afirma algo sin fuente no compila.
// `revisado` dice cuándo se verificó por última vez lo que la guía afirma.
const guias = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/guias' }),
  schema: z
    .object({
      title: z.string().min(10).max(90),
      description: z.string().min(60).max(170),
      categoria,
      orden: z.number().int().positive(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      revisado: z.coerce.date(),
      keywords: z.array(z.string()).min(2).max(8),
      /** Fuentes oficiales o de autoridad; nunca competencia ni tiendas de terceros. */
      fuentes: z
        .array(z.object({ titulo: z.string(), url: z.url() }).strict())
        .min(1)
        .max(8),
      faqs: z
        .array(z.object({ pregunta: z.string(), respuesta: z.string().min(40) }).strict())
        .max(6)
        .default([]),
      /** Datos que cambian con el tiempo y que el lector debe comprobar por su cuenta. */
      verificar: z.array(z.string()).max(6).default([]),
      borrador: z.boolean().default(false)
    })
    .strict()
});

export const collections = { guias };
