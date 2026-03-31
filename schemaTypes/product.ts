import { defineField, defineType } from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
    }),
    defineField({
      name: 'flavors',
      title: 'Flavors',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'flavor'}],
        },
      ],
    }),
    defineField({
      name: 'maxFlavors',
      title: 'Max Flavors',
      type: 'number',
    }),
    defineField({
      name: 'toppings',
      title: 'Toppings',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'topping'}],
        },
      ],
    }),
    defineField({
      name: 'maxToppings',
      title: 'Max Toppings',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
})
