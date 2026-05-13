"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/src/components/ui/button'

const sectionVariant = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, staggerChildren: 0.12 },
  },
}

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const featuredItems = [
  {
    name: 'Prime Steak',
    description: 'Charcoal seared with truffle jus, confit potato, and market greens.',
    price: '$58',
    image: '/images/steak.avif',
    category: 'Signature Dish',
    rating: 4.9,
  },
  {
    name: 'Lobster Cappellini',
    description: 'Silky citrus butter, fennel pollen, and hand-torn herbs.',
    price: '$46',
    image: '/images/Lobster%20Cappellini.avif',
    category: 'Chef Special',
    rating: 4.8,
  },
  {
    name: 'Butter-Poached Lobster',
    description: 'Bright citrus beurre blanc, fennel, and herb oil finished over delicate pasta.',
    price: '$76',
    image: '/images/Seasonal%20Tasting.avif',
    category: 'Seasonal',
    rating: 4.9,
  },
  {
    name: 'Black Truffle Risotto',
    description: 'A velvety arborio rice course folded with aged parmesan and wild mushrooms.',
    price: '$64',
    image: '/images/fine_dining.avif',
    category: 'Signature Dish',
    rating: 4.7,
  },
  {
    name: 'Chef’s Signature Course',
    description: 'A composed seasonal plate with fire-kissed vegetables, jus, and micro herbs.',
    price: '$68',
    image: '/images/jirayu.avif',
    category: 'Chef Special',
    rating: 5.0,
  },
  {
    name: 'Fresh Juices',
    description: 'Pressed daily from citrus, herbs, and orchard fruit.',
    price: '$18',
    image: '/images/juices.avif',
    category: 'Seasonal',
    rating: 4.6,
  },
  {
    name: 'Dessert Selection',
    description: 'A final course built around cream, citrus, and seasonal berries.',
    price: '$22',
    image: '/images/desserts.avif',
    category: 'Chef Special',
    rating: 4.8,
  },
  {
    name: 'Interior Detail',
    description: 'A softly lit room designed to make every table feel private.',
    price: '$0',
    image: '/images/resturant_interior.avif',
    category: 'Signature Dish',
    rating: 4.7,
  },
  {
    name: 'Chef Portrait',
    description: 'The hands behind the menu and the precision behind the experience.',
    price: '$0',
    image: '/images/chef.avif',
    category: 'Chef Special',
    rating: 4.9,
  },
  {
    name: 'Hero Scene',
    description: 'The atmosphere that sets the tone before the first course arrives.',
    price: '$0',
    image: '/images/hero.avif',
    category: 'Seasonal',
    rating: 4.8,
  },
  {
    name: 'Luxury Showcase',
    description: 'An elegant visual statement of the restaurant’s refined identity.',
    price: '$0',
    image: '/images/luxury_resturant.avif',
    category: 'Signature Dish',
    rating: 4.9,
  },
]

export default function Menu() {
  return (
    <section id="menu" className="bg-[#0c0c0c] px-5 py-24 sm:px-8 lg:px-14 xl:px-20 2xl:px-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-200/60">Featured Menu</p>
            <h2 className="mt-4 text-4xl md:text-5xl font-serif text-white">Signature plates, composed with intention.</h2>
          </div>
          <p className="max-w-xl text-slate-300 leading-8">
            Each dish balances richness and restraint, using exceptional ingredients and elegant presentation to create a memorable tasting experience.
          </p>
        </div>
      </div>

      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.14 }}
        className="mt-12 mx-auto w-full max-w-[1500px]"
      >
        <div className="grid gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredItems.map((item, index) => (
            <motion.article
              key={`${item.name}-${index}`}
              variants={cardVariant}
              whileHover={{ y: -8, transition: { duration: 0.22 } }}
              className="group relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/5 shadow-[0_0_0_rgba(0,0,0,0)] transition-all duration-300 hover:border-amber-300/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.16),0_18px_42px_rgba(0,0,0,0.35)]"
            >
              <div className="pointer-events-none absolute inset-y-0 -left-2 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 blur-sm transition-all duration-700 group-hover:left-[95%] group-hover:opacity-100" />
              <div className="relative h-72">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-sm text-white backdrop-blur-md">
                  {item.price}
                </div>
                <div className="absolute right-5 top-5 rounded-full border border-amber-200/35 bg-black/35 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-amber-100 backdrop-blur-md">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif text-white">{item.name}</h3>
                <div className="mt-2 flex items-center gap-2 text-sm text-amber-200">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="text-slate-300">{item.rating.toFixed(1)}</span>
                </div>
                <p className="mt-3 text-slate-300 leading-7">{item.description}</p>
                <Button variant="outline" className="mt-6 w-full" aria-label={`Reserve the ${item.name} dining experience`}>
                  Reserve this experience
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}