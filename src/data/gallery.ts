// Add your actual image filenames to /public/gallery/
// Format: { src: filename, alt: { de: string, en: string } }
export type GalleryImage = {
  src: string
  alt: { de: string; en: string }
}

export const galleryImages: GalleryImage[] = [
  { src: '/reference/butter-chicken.webp', alt: { de: 'Butter Chicken', en: 'Butter Chicken' } },
  { src: '/reference/interior.webp', alt: { de: 'Restaurantinnenraum', en: 'Restaurant Interior' } },
  { src: '/reference/tandoor.webp', alt: { de: 'Tandoor-Ofen', en: 'Tandoor Oven' } },
  { src: '/reference/thali.webp', alt: { de: 'Thali-Gericht', en: 'Thali Plate' } },
  { src: '/reference/dessert.webp', alt: { de: 'Gulab Jamun Dessert', en: 'Gulab Jamun Dessert' } },
  { src: '/reference/table.webp', alt: { de: 'Tischdekoration', en: 'Table Setting' } },
]
