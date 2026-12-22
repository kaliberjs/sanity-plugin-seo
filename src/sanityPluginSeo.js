import { definePlugin } from 'sanity'
import { schema, defaultShareImageField } from './schema.js'

export { SeoAnalysis } from './components/SeoAnalysis.js'
export { typeHasSeo } from './typeHasSeo.js'
export { defaultShareImageField }

/** @import { FieldDefinition } from 'sanity' */

export const sanityPluginSeo = definePlugin(
  /** @param {{ shareImageField?: FieldDefinition } | void} [options] */
  (options = {}) => ({
    name: 'sanity-plugin-seo',
    schema: {
      types: (prev) => prev.concat(schema(options || {}))
    },
  })
)
