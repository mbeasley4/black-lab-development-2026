import {CodeBlockIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

/** A short code sample shown in an article (see components/PortableTextComponents). */
export const codeBlockType = defineType({
  name: 'codeBlock',
  title: 'Code block',
  type: 'object',
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      description: 'Short name such as js, ts, php or bash.',
    }),
    defineField({
      name: 'code',
      title: 'Code',
      type: 'text',
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {title: 'code', subtitle: 'language'},
  },
})
