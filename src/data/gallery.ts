// Approved photographs are served from /public/images/jilebi/.
export type GalleryImage = {
  src: string
  alt: { de: string; en: string }
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/jilebi/butter-chicken.webp', alt: { de: 'Butter Chicken', en: 'Butter Chicken' } },
  { src: '/images/jilebi/interior.webp', alt: { de: 'Restaurantinnenraum', en: 'Restaurant Interior' } },
  { src: '/images/jilebi/cooking-chef.webp', alt: { de: 'Koch bereitet Curry zu', en: 'Chef preparing curry' } },
  { src: '/images/jilebi/thali.webp', alt: { de: 'Thali-Gericht', en: 'Thali Plate' } },
  { src: '/images/jilebi/dessert.webp', alt: { de: 'Gulab Jamun Dessert', en: 'Gulab Jamun Dessert' } },
  { src: '/images/jilebi/table.webp', alt: { de: 'Tischdekoration', en: 'Table Setting' } },
]
