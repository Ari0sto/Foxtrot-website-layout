export interface Product {
  id: string;
  code: string;
  name: string;
  price: number;
  oldPrice?: number;
  personalPrice?: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  badges: string[];
  creditInfo: string; // например: "от 43899 ₴/мес"
}

export const mockProducts: Product[] = [
  {
    id: '1',
    code: '7184586',
    name: 'Ноутбук DURABOOK S14 Standard Black (S4E2R3AA3BXE)',
    price: 131695,
    personalPrice: 125110,
    rating: 4.5,
    reviewsCount: 3,
    imageUrl: 'https://files.foxtrot.com.ua/PhotoNew/img_0_58_30389_0_1_UitAZG_Small.jpg',
    badges: ['-5% онлайн', 'https://files.foxtrot.com.ua/SpecialOffersNew/img_47199_3_29_kuEUes.png'],
    creditInfo: 'от 43899 ₴/мес'
  },
  {
    id: '2',
    code: '7008561',
    name: 'Ноутбук DURABOOK Z14 Basic Black (Z4E1Q4DA3BXX)',
    price: 221999,
    oldPrice: 235000,
    personalPrice: 210899,
    rating: 4.8,
    reviewsCount: 7,
    imageUrl: 'https://files.foxtrot.com.ua/PhotoNew/img_0_58_26810_0_1_l7ICls_Small.jpg',
    badges: ['-5% онлайн', 'https://files.foxtrot.com.ua/SpecialOffersNew/img_47199_3_29_kuEUes.png'],
    creditInfo: 'от 74000 ₴/мес'
  },
  {
    id: '3',
    code: '7008562',
    name: 'Ноутбук DURABOOK Z14 Basic Black (Z4E2Q3DE3BXX)',
    price: 242999,
    personalPrice: 242999,
    rating: 4.9,
    reviewsCount: 3,
    imageUrl: 'https://files.foxtrot.com.ua/PhotoNew/img_0_58_26811_0_1_6wzTrS_Small.jpg',
    badges: ['-5% онлайн', 'https://files.foxtrot.com.ua/SpecialOffersNew/img_47199_3_29_kuEUes.png'],
    creditInfo: 'от 81000 ₴/мес'
  },
  {
    id: '4',
    code: '7184589',
    name: 'Ноутбук DURABOOK Z14I Basic Black (Z4E2R3DE3BXX)',
    price: 224978,
    personalPrice: 224978,
    rating: 5.0,
    reviewsCount: 2,
    imageUrl: 'https://files.foxtrot.com.ua/PhotoNew/img_0_58_30396_0_1_kGIhO0_Small.jpg',
    badges: ['-5% онлайн', 'https://files.foxtrot.com.ua/SpecialOffersNew/img_47199_3_29_kuEUes.png'],
    creditInfo: 'от 74993 ₴/мес'
  },
  {
    id: '5',
    code: '7008557',
    name: 'Ноутбук DURABOOK S14 Standard Black (S4E2Q3AA3BXE)',
    price: 137999,
    personalPrice: 137999,
    rating: 4.8,
    reviewsCount: 5,
    imageUrl: 'https://files.foxtrot.com.ua/PhotoNew/img_0_58_26806_0_1_aMn4in_Small.jpg',
    badges: ['-5% онлайн', 'https://files.foxtrot.com.ua/SpecialOffersNew/img_47199_3_29_kuEUes.png'],
    creditInfo: 'от 46000 ₴/мес'
  }
];