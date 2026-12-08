import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
const editorial = defineCollection({type:'content', schema:z.object({title:z.string(),description:z.string(),date:z.coerce.date(),category:z.enum(['Development','Project News','Technology','Releases','Community','Security','Announcements']),author:z.string().default('Nexa Linux Team'),status:z.enum(['published','draft']).default('draft'),featured:z.boolean().default(false)})});
export const collections={news:editorial,announcements:editorial,releases:editorial};
