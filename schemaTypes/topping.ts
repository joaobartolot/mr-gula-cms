import { defineField, defineType } from 'sanity'

export const toppingType = defineType({
  name: 'topping',
  title: 'Topping',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'additionalPrice',
      title: 'Additional Price',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
    },
  },
})
