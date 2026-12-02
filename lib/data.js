export const products = [
  { slug: 'hadu-bamboo-bra', name: 'Hadu', type: 'Bras', material: 'Bamboo', price: 59, rating: '4.9', image: 'hadu', alt: 'hadu-alt', color: 'Ruby', description: 'A soft bamboo bra with a supportive, second-skin feel for yoga and everyday movement.' },
  { slug: 'asa-bamboo-legging', name: 'Asa', type: 'Leggings', material: 'Bamboo', price: 69, rating: '4.9', image: 'asa', alt: 'asa-alt', color: 'Ruby', description: 'High-waisted bamboo leggings designed for softness, coverage and complete freedom of movement.' },
  { slug: 'samskara-bamboo-bra', name: 'Samskara', type: 'Bras', material: 'Bamboo', price: 69, rating: '4.7', image: 'samskara', color: 'Ruby', description: 'A clean, sculpting bamboo bra that moves comfortably through every practice.' },
  { slug: 'nala-legging-en-bambou', name: 'Nala', type: 'Leggings', material: 'Bamboo', price: 79, rating: '4.8', image: 'nala', color: 'Ruby', description: 'Soft, breathable bamboo leggings with a flattering high-rise waist.' },
  { slug: 'twist-top', name: 'Twist', type: 'T-shirts', material: 'Lyocell', price: 32.5, regularPrice: 65, rating: '4.8', image: 'twist', color: 'White', description: 'An easy lyocell top with a soft drape and an elegant twisted detail.' },
  { slug: 'daksha-long-sleeve-t-shirt', name: 'Daksha', type: 'T-shirts', material: 'Bamboo', price: 65, rating: '4.9', image: 'daksha', color: 'Black', description: 'A long-sleeve bamboo layer for slower practices and life beyond the mat.' },
  { slug: 'morjim-fluid-yoga-pants', name: 'Morjim', type: 'Pants', material: 'Lyocell', price: 85, rating: '4.8', image: 'morjim', color: 'Black', description: 'A flowing silhouette, soft fabric and comfort that moves with you, on and off the mat.' },
  { slug: 'jaipur-fluid-pants', name: 'Jaipur', type: 'Pants', material: 'Lyocell', price: 89, rating: '4.7', image: 'jaipur', color: 'Ruby', description: 'Relaxed fluid pants with an effortless drape for yoga and everyday wear.' },
  { slug: 'bija-top-with-built-in-bra', name: 'Bija', type: 'T-shirts', material: 'Bamboo', price: 39.5, regularPrice: 79, rating: '4.9', image: 'bija', color: 'Moka', description: 'A streamlined yoga top with an integrated bra for simple, comfortable support.' },
  { slug: 'kavali-cotton-leggings-deep-dye', name: 'Kavali', type: 'Leggings', material: 'Organic cotton', price: 95, rating: '4.6', image: 'kavali', color: 'Ruby', description: 'Deep-dye cotton leggings with a supportive high waist and a naturally breathable feel.' },
  { slug: 'pali-high-waisted-jacquard-leggings', name: 'Pali', type: 'Leggings', material: 'Seamless jacquard', price: 89, rating: '5.0', image: 'pali', color: 'Moka', description: 'High-waisted seamless jacquard leggings made for unrestricted practice.' },
];

export const categories = [
  { name: 'Leggings', image: 'leggings', text: 'Soft support for every flow' },
  { name: 'Bras', image: 'bras', text: 'Comfort that moves with you' },
  { name: 'Pants', image: 'pants', text: 'Fluid shapes, easy movement' },
  { name: 'T-shirts', image: 'tshirts', text: 'Natural layers for every day' },
];

export const formatPrice = (price) => `€${price.toFixed(2).replace('.', ',')}`;
