"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'

const galleryImages = [
  { src: '/images/steak.avif', alt: 'Charcoal-seared steak plated with truffle jus and market greens' },
  { src: '/images/Lobster%20Cappellini.avif', alt: 'Lobster cappellini finished with citrus butter and herbs' },
  { src: '/images/Seasonal%20Tasting.avif', alt: 'Seasonal tasting course with butter-poached lobster' },
  { src: '/images/fine_dining.avif', alt: 'Fine dining plate with black truffle risotto and elegant garnish' },
  { src: '/images/jirayu.avif', alt: 'Chef signature course with fire-kissed vegetables and refined plating' },
  { src: '/images/juices.avif', alt: 'Fresh pressed juices served in a polished tasting setting' },
  { src: '/images/desserts.avif', alt: 'Dessert selection with cream, citrus, and seasonal berries' },
  { src: '/images/resturant_interior.avif', alt: 'Aureum dining interior with intimate warm lighting and luxury finishes' },
  { src: '/images/chef.avif', alt: 'Chef portrait in the Aureum kitchen preparing a seasonal menu' },
  { src: '/images/hero.avif', alt: 'Hero dining scene with moody lighting and a refined restaurant atmosphere' },
  { src: '/images/luxury_resturant.avif', alt: 'Luxury dining showcase with elevated plating and elegant ambiance' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#090909] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-sm uppercase tracking-[0.35em] text-amber-200/60"
        >
          Gallery
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 text-4xl md:text-5xl font-serif text-white"
        >
          A visual taste of the experience.
        </motion.h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -7, transition: { duration: 0.22 } }}
              className={`relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/5 ${index === 0 ? 'sm:col-span-2 xl:col-span-1 xl:row-span-2 min-h-[420px]' : 'min-h-[240px]'}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.08]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}