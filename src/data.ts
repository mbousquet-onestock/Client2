import { Client, Product } from './types';

export const PRODUCTS: Product[] = [
  { name: 'E25DUNE.V', price: 25.00, color: 'Blanc', size: '38', sku: '1562020', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_853008_7120_1.jpg' },
  { name: 'H25HELLO.T', price: 10.00, color: 'Marine', size: 'S', sku: '2051702', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_854856_7271_1.jpg' },
  { name: 'E24BRAZIL.D', price: 12.00, color: 'Light stone', size: '36', sku: '1411220', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_850447_6987_1.jpg' },
  { name: 'E26TOKYO.D', price: 34.19, color: 'Dark grey', size: '46', sku: '2448242', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855020_7391_1.jpg' },
  { name: 'E26CANNES.G', price: 59.99, color: 'Kaki', size: '48', sku: '2501608', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855505_7353_1.jpg' },
  { name: 'E26BRESIL.V', price: 39.99, color: 'Stone', size: '48', sku: '2393993', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855155_7384_1.jpg' },
  { name: 'E26BRESIL.V', price: 35.99, color: 'Black washed', size: '50', sku: '2394002', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855155_7389_1.jpg' },
  { name: 'E26DANCING.C', price: 31.49, color: 'Jaune', size: '48', sku: '2466305', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855455_7350_1.jpg' },
  { name: 'H25HAPPY.T', price: 6.00, color: 'Pivoine', size: 'M', sku: '1897420', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_854685_7233_1.jpg' },
  { name: 'E26CLELIA.R', price: 35.99, color: 'Ecru', size: '44', sku: '2506411', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855543_7322_1.jpg' },
  { name: 'E26COOLGIRLD', price: 31.99, color: 'Dark stone', size: '42', sku: '2501683', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855506_7382_1.jpg' },
  { name: 'E26POMPON.D', price: 35.99, color: 'Black', size: '40', sku: '2402487', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855084_7383_1.jpg' },
  { name: 'E26COOL.P', price: 28.79, color: 'Blanc cassé', size: '40', sku: '2370204', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855101_7321_1.jpg' },
  { name: 'H25KLEO.T', price: 23.99, color: 'Marron', size: 'L', sku: '2049002', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_854826_7265_1.jpg' },
  { name: 'E26CLOUD.C', price: 29.60, color: 'Noir', size: '42', sku: '2791628', imageUrl: 'https://medias.graindemalice.fr/products/MKP/mp_855968_7360_1.jpg' },
];

export const CLIENTS: Client[] = [
  {
    id: '1',
    firstName: 'Selma',
    lastName: 'YVORRA',
    email: 'selma.berrada44@gmail.com',
    phone: '0637805416',
    phonePrefix: '+33',
    address: '44370 VARADES',
    zipCode: '44370',
    city: 'VARADES',
    region: 'Pays de la Loire',
    country: 'France',
    fidelityId: 'Fid-JAC 18221000529',
    points: 101.0,
    pointsExpDate: '2026-03-16',
    fidelityCheques: 14,
    fidelityChequesValue: 140,
    newsletterEmail: true,
    newsletterSms: false,
    deliveryAddress: '104 place de la Victoire, 44370 VARADES',
    orders: [
      {
        id: 'JAC-1822 | 6423_1_70811',
        date: '02/01/2026',
        total: 66.50,
        store: 'JAC-1822 LA BAULE GAL DE GAULLE',
        items: [
          { ...PRODUCTS[0], quantity: 1 },
          { ...PRODUCTS[1], quantity: 1 },
        ]
      },
      {
        id: 'JAC-1822 | 6423_1_69879',
        date: '14/11/2025',
        total: 49.00,
        store: 'JAC-1822 LA BAULE GAL DE GAULLE',
        items: [
          { ...PRODUCTS[2], quantity: 1 },
        ]
      }
    ],
    children: [
      { id: 'c1', name: 'ASSIA YVORRA', gender: 'Fille', relation: 'Enfant', birthDate: '2019-10-20' },
      { id: 'c2', name: '0 - 1', gender: 'Garçon', relation: 'Enfant', birthDate: '2015-08-15' },
      { id: 'c3', name: 'Jad', gender: 'Garçon', relation: 'Enfant', birthDate: '2023-05-04' },
    ],
    appointments: []
  },
  {
    id: '2',
    firstName: 'Jean',
    lastName: 'BERNARD',
    email: 'jean.bernard@example.com',
    phone: '0633218196',
    phonePrefix: '+33',
    address: '8 avenue des Champs-Élysées',
    zipCode: '75001',
    city: 'Paris',
    region: 'Île-de-France',
    country: 'France',
    fidelityId: 'Fid-JAC 18221000530',
    points: 45.0,
    pointsExpDate: '2026-06-12',
    fidelityCheques: 2,
    fidelityChequesValue: 20,
    newsletterEmail: true,
    newsletterSms: true,
    deliveryAddress: '8 avenue des Champs-Élysées, 75001 Paris',
    orders: [],
    children: [],
    appointments: []
  },
  {
    id: '3',
    firstName: 'Philippe',
    lastName: 'PETIT',
    email: 'philippe.petit@example.com',
    phone: '0690838637',
    phonePrefix: '+33',
    address: '72 rue de la Paix',
    zipCode: '31000',
    city: 'Toulouse',
    region: 'Occitanie',
    country: 'France',
    fidelityId: 'Fid-JAC 18221000531',
    points: 12.0,
    pointsExpDate: '2026-01-10',
    fidelityCheques: 0,
    fidelityChequesValue: 0,
    newsletterEmail: false,
    newsletterSms: false,
    deliveryAddress: '72 rue de la Paix, 31000 Toulouse',
    orders: [],
    children: [],
    appointments: []
  },
  {
    id: '4',
    firstName: 'Nathalie',
    lastName: 'THOMAS',
    email: 'nathalie.thomas@example.com',
    phone: '0642351161',
    phonePrefix: '+33',
    address: '89 rue du Commerce',
    zipCode: '44000',
    city: 'Nantes',
    region: 'Pays de la Loire',
    country: 'France',
    fidelityId: 'Fid-JAC 18221000532',
    points: 78.5,
    pointsExpDate: '2026-08-20',
    fidelityCheques: 3,
    fidelityChequesValue: 30,
    newsletterEmail: true,
    newsletterSms: true,
    deliveryAddress: '89 rue du Commerce, 44000 Nantes',
    orders: [
      {
        id: 'JAC-4400 | 7211_2_81234',
        date: '12/02/2026',
        total: 94.18,
        store: 'JAC-4400 NANTES CENTRE',
        items: [
          { ...PRODUCTS[3], quantity: 1 },
          { ...PRODUCTS[4], quantity: 1 },
        ]
      },
      {
        id: 'JAC-4400 | 7211_2_79562',
        date: '20/12/2025',
        total: 39.99,
        store: 'JAC-4400 NANTES CENTRE',
        items: [
          { ...PRODUCTS[5], quantity: 1 },
        ]
      }
    ],
    children: [
      { id: 'c4', name: 'Leo Thomas', gender: 'Garçon', relation: 'Enfant', birthDate: '2018-05-12' },
      { id: 'c5', name: 'Emma Thomas', gender: 'Fille', relation: 'Enfant', birthDate: '2021-11-03' },
    ],
    appointments: [
      {
        id: 'a1',
        date: '24/03/2026',
        time: 'de 11:00 à 11:30',
        type: 'Dépôts seconde vie',
        staffName: '',
        badge: 'Dépôts seconde vie',
        status: 'Confirmé'
      }
    ]
  }
];
