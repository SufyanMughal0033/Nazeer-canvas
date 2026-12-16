export const BUSINESS = {
  name: 'Nazeer Canvas & Rubber Parts',
  owner: 'Muaz Akber',
  phoneDisplay: '03198723201',
  phoneHref: 'tel:+923198723201',
  whatsappDisplay: '03192723201',
  whatsappBase: 'https://wa.me/923192723201',
  address: 'Tatha Pull, Near Arshad Motors, Rana G Paint, Street #4, West Canal Road, Faisalabad, Pakistan.',
  hours: '10:00 AM – 9:00 PM',
  maps: 'https://maps.app.goo.gl/7uWJwqbXbKUUu7rn8',
  credit: 'https://techlance.website/',
}

export const whatsappLink = (message) =>
  message ? `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}` : BUSINESS.whatsappBase

export const IMAGES = {
  inventory: '/images/1000152917.jpg',
  owner: '/images/1000152929.jpg',
  exterior: '/images/1000152935.jpg',
  products: '/images/1000152920.jpg',
  catalog: '/images/automotive-bushes-and-mounts.png',
  bushes: '/images/suspension-rubber-bushes.jpg',
  mounts: '/images/engine-foundation-mounts.jpg',
}

export const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Our Brands', href: '#brands' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

// pos = focal point of the crop, zoom = how tightly the shared photo is cropped for that card
export const PRODUCTS = [
  { title: 'Suspension Bushes', img: IMAGES.bushes, pos: '50% 50%', zoom: 1,
    text: 'Rubber and metal suspension bushes for automotive applications. Ask us about your vehicle.' },
  { title: 'Rubber Bushes', img: IMAGES.bushes, pos: '50% 50%', zoom: 1,
    text: 'A range of automotive rubber bushes. Message us with your vehicle details to enquire.' },
  { title: 'Foundation Bushes', img: IMAGES.bushes, pos: '50% 50%', zoom: 1,
    text: 'Automotive foundation bushes and related rubber components. Contact us to check availability.' },
  { title: 'Engine Mounts', img: IMAGES.mounts, pos: '50% 50%', zoom: 1,
    text: 'Engine mounting components for various automotive applications. Enquire for your vehicle.' },
  { title: 'Suspension Mountings', img: IMAGES.mounts, pos: '50% 50%', zoom: 1,
    text: 'Suspension mounting components for automotive applications. Contact us with your requirement.' },
]


export const BRANDS = [
  {
    category: 'Japanese & Pakistani Market',
    vehicles: [
      'Toyota Corolla',
      'Toyota Yaris',
      'Toyota Fortuner',
      'Toyota Prado',
      'Toyota Land Cruiser',
      'Toyota Hilux Revo',
      'Lexus LX',
      'Lexus RX',
      'Honda Civic',
      'Honda City',
      'Honda Accord',
      'Honda Vezel',
      'Honda BR-V',
      'Honda HR-V',
      'Honda N-Box',
      'Toyota Aqua',
      'Toyota Prius',
      'Toyota Vitz',
      'Toyota Passo',
      'Toyota Raize',
      'Suzuki Alto',
      'Suzuki Cultus',
      'Suzuki Swift',
      'Suzuki Wagon R',
      'Suzuki Bolan',
      'Suzuki Every',
    ],
  },
  {
    category: 'German Vehicles',
    vehicles: [
      'Mercedes-Benz C-Class',
      'Mercedes-Benz E-Class',
      'Mercedes-Benz S-Class',
      'Mercedes-Benz G-Class',
      'BMW 3 Series',
      'BMW 5 Series',
      'BMW 7 Series',
      'BMW X5',
      'BMW X7',
      'Audi A4',
      'Audi A6',
      'Audi Q5',
      'Audi Q7',
      'Porsche Cayenne',
      'Porsche Macan',
      'Porsche Panamera',
    ],
  },
  {
    category: 'British & European Vehicles',
    vehicles: [
      'Range Rover Vogue',
      'Range Rover Sport',
      'Land Rover Defender',
      'Jaguar XF',
      'Bentley Bentayga',
      'Bentley Continental GT',
      'Rolls-Royce Ghost',
      'Volvo XC90',
      'Volkswagen Golf',
      'Skoda Superb',
      'Ferrari',
      'Lamborghini Urus',
    ],
  },
  {
    category: 'Chinese Vehicles',
    vehicles: [
      'BYD Atto 3',
      'BYD Seal',
      'BYD Dolphin',
      'MG HS',
      'MG ZS',
      'MG 4 EV',
      'Haval H6',
      'Haval Jolion',
      'Changan Oshan X7',
      'Changan Alsvin',
      'Changan UNI-K',
      'Jetour Dashing',
      'Jetour X70',
      'Deepal S07',
      'Geely Starray',
      'Jaecoo J7',
      'Omoda E5',
    ],
  },
  {
    category: 'American Vehicles',
    vehicles: [
      'Ford Mustang',
      'Ford Explorer',
      'Ford Ranger',
      'Chevrolet Camaro',
      'Chevrolet Tahoe',
      'GMC Yukon',
      'Jeep Wrangler',
      'Jeep Grand Cherokee',
      'Tesla Model 3',
      'Tesla Model Y',
      'Dodge Charger',
      'Cadillac Escalade',
    ],
  },
  {
    category: 'Korean Vehicles',
    vehicles: [
      'Hyundai Tucson',
      'Hyundai Santa Fe',
      'Hyundai Elantra',
      'Hyundai Sonata',
      'Kia Sportage',
      'Kia Sorento',
      'Kia Stonic',
      'Kia Picanto',
      'Genesis GV80',
    ],
  },
]

export const BENEFITS = [
  { icon: 'Award', title: '10 Years of Experience', text: 'A decade working with automotive rubber and suspension parts.' },
  { icon: 'Wrench', title: 'Specialized Automotive Components', text: 'Our focus is rubber and suspension-related products for vehicles.' },
  { icon: 'Handshake', title: 'Customer-Focused Service', text: 'Talk to the owner directly by phone, WhatsApp or in the shop.' },
  { icon: 'Clock', title: 'Convenient Business Hours', text: `Open ${BUSINESS.hours}, with a late closing time.` },
]

export const GALLERY = [
  { src: IMAGES.inventory, alt: 'Shop inventory and product shelves at Nazeer Canvas & Rubber Parts', caption: 'Shop inventory and product shelves', span: 'md:col-span-2 md:row-span-2' },
  { src: IMAGES.exterior, alt: 'Shop exterior and signboard of Nazeer Canvas & Rubber Parts', caption: 'Shop exterior and signboard', span: '' },
  { src: IMAGES.products, alt: 'Suspension and rubber product display', caption: 'Suspension and rubber product display', span: '' },
  { src: IMAGES.owner, alt: 'Muaz Akber, owner of Nazeer Canvas & Rubber Parts', caption: 'Muaz Akber, owner', span: 'md:col-span-2' },
  { src: IMAGES.catalog, alt: 'Automotive rubber bushes and engine mounting product assortment', caption: 'Rubber bushes and automotive mounts', span: 'md:col-span-2' },
]
