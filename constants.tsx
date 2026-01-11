
import { Pet, Gender, User } from './types';

export const MOCK_USER: User = {
  name: '亲爱的小猫奴',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEQcVmqsg5s7NVatbVISBOvgZWtnkTkZquAFYwFNhmvWcfdiE4lsiNz-mEAJnyFNAUn44h6NrihZPBQ6vku0mYiryqWfBR13KZh0jwk0OLLVUvBpwTqnJdR2otjBcDKmyM-RPHgaarIKufF1jSd0JvfuBYZzvX7XH5EUiNsf-uV9RTCBRb0FzerfoVpbku-fSvctGH12gQbKO3Q5_EIAKJcaOkR8PFidieNi_SpoppQNRiB0aD8A3k6SXULNyU2B2bP0-dRvr3VvD9',
  creditScore: 98,
  stats: {
    following: 12,
    likes: 356,
    adopting: 2
  }
};

export const MOCK_PETS: Pet[] = [
  {
    id: '11111111-1111-1111-1111-111111111111',
    name: '波比',
    breed: '金毛犬',
    age: '2岁',
    distance: '1.2km',
    gender: Gender.MALE,
    weight: '25kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1--RB45HUvouaDNO0xTkRguona7BhtDg0kukefytC9GutdM4MaK5fIx8J8kN8R8aG-H7w5fJQEpTXKQz2ZJV4QdOxt6U8KaNxZbFufKI6T5zW3SOQvg4I7TcVZ1VE7Ki4KktzNMt5TAziyUJ14MCGlvOXWyKNdySX9-uCtUsHfa19eaBB8kosis2-X8LCgAaPz0_c7765_Pe2k_Ysp-zQHXm91gKoTCwYHAtzsQdFA1uhYYDWTw81N8N24R97ZMpYt_b2wBm_tgLw',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1--RB45HUvouaDNO0xTkRguona7BhtDg0kukefytC9GutdM4MaK5fIx8J8kN8R8aG-H7w5fJQEpTXKQz2ZJV4QdOxt6U8KaNxZbFufKI6T5zW3SOQvg4I7TcVZ1VE7Ki4KktzNMt5TAziyUJ14MCGlvOXWyKNdySX9-uCtUsHfa19eaBB8kosis2-X8LCgAaPz0_c7765_Pe2k_Ysp-zQHXm91gKoTCwYHAtzsQdFA1uhYYDWTw81N8N24R97ZMpYt_b2wBm_tgLw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB9cFleZ2-vMfDOJcAqwh27S4FoVfWCPtItSycrBtWwgGOw17emUtg8g1TBpyk8eE5_anlShw2sXqbwP_3te7FYG0hw3Pqwm_S1KJ7RUGpR7hlEzJV7h8a4TQ4K9yhGNP-RN10_s6iB_SDD_zR8tNEoRuPT_Ep75BJkNSkr261reRYMOV8plYcLI9wfi1VLawadMgfbVImlGp0PhyZyxukvJxCOCUuucDEl6cdVH7aFqR3ueFAaYF6YfqG5iNXG_SeHONfW2fojeDpD'
    ],
    location: '上海市 · 浦东新区',
    tags: ['已打疫苗', '性格温顺', '适龄绝育'],
    story: '波比是在公园的长椅旁被发现的，当时它正安静地等待着谁。它是一只非常懂事的金毛，不乱叫，对人类和其他动物都非常友好。它喜欢在草地上奔跑，也喜欢安静地躺在你的脚边。',
    requirements: ['在本地有稳定居所，全家同意领养', '科学喂养，每年按时接种疫苗', '接受志愿者不定期线上回访', '不离不弃，生病需及时送医'],
    category: 'dog'
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    name: '奶昔',
    breed: '中华田园猫',
    age: '6个月',
    distance: '0.5km',
    gender: Gender.FEMALE,
    weight: '3kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqEE40Js8J4y4reALb0XERSAeJYMwmOy2NPaPU5awsTK8rO4SGV2Q1tZ33ssChTy77vWIkrKUgj1OklaL3MP5myaIooRPNBjdoYriTkOvC_ZR-5yxERsQ4jDowXHQlolwQOwrcCbFLw9y2Nsm0KHrfLA6-FH1fAo3cIqxmXch2xOKWoXZKZWDsCy_y9cBEQ8R4nRrIfaWPe7HouvEKh49RyNimnBbH8A2XFF63QT6ZLVODLwJCO_AYQ3quuDGZrL67q7_v8cPlRbxY',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDqEE40Js8J4y4reALb0XERSAeJYMwmOy2NPaPU5awsTK8rO4SGV2Q1tZ33ssChTy77vWIkrKUgj1OklaL3MP5myaIooRPNBjdoYriTkOvC_ZR-5yxERsQ4jDowXHQlolwQOwrcCbFLw9y2Nsm0KHrfLA6-FH1fAo3cIqxmXch2xOKWoXZKZWDsCy_y9cBEQ8R4nRrIfaWPe7HouvEKh49RyNimnBbH8A2XFF63QT6ZLVODLwJCO_AYQ3quuDGZrL67q7_v8cPlRbxY'],
    location: '上海市 · 静安区',
    tags: ['已驱虫', '活泼好动'],
    story: '奶昔是一只非常活泼的小猫，最喜欢玩逗猫棒。',
    requirements: ['封窗', '不离不弃'],
    category: 'cat'
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    name: '团子',
    breed: '垂耳兔',
    age: '1岁',
    distance: '2.1km',
    gender: Gender.FEMALE,
    weight: '1.5kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-wddL_TG5DZTa5OImQstrjrvnhxegCuj_wBx-Oi1jlT2ZOpJL8AwT9TfU70HxCKXiKm1I5iTXfFxZ4EsDiQmy6iv3WpVQTg2eleMjW4cyvfm1pDpQsHtjpjf9h4nBzPvUtXvXikehNWxtDFcVcQQVwkHx-ZIN9k88dPjKuPNb-ZzIIivxHD7cH-ljSvbjmafbtKS75t2Q75GINK78TxHD0P5RFWeCMfYmnyn0ZXteUArbJfJ5QDML4jwqO2pu6jFUDaVFzzvWhrXV',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuC-wddL_TG5DZTa5OImQstrjrvnhxegCuj_wBx-Oi1jlT2ZOpJL8AwT9TfU70HxCKXiKm1I5iTXfFxZ4EsDiQmy6iv3WpVQTg2eleMjW4cyvfm1pDpQsHtjpjf9h4nBzPvUtXvXikehNWxtDFcVcQQVwkHx-ZIN9k88dPjKuPNb-ZzIIivxHD7cH-ljSvbjmafbtKS75t2Q75GINK78TxHD0P5RFWeCMfYmnyn0ZXteUArbJfJ5QDML4jwqO2pu6jFUDaVFzzvWhrXV'],
    location: '上海市 · 黄浦区',
    tags: ['乖巧', '爱吃胡萝卜'],
    story: '团子是一只非常安静的小兔子，喜欢被抚摸。',
    requirements: ['科学喂食干草和兔粮'],
    category: 'rabbit'
  },
  {
    id: '44444444-4444-4444-4444-444444444444',
    name: '哈瑞',
    breed: '哈士奇',
    age: '3岁',
    distance: '1.8km',
    gender: Gender.MALE,
    weight: '20kg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhRmotbaXb5zuDMDaqHGl0QfmY20mrLGJcxXvYgeu5W5AD9XYMmEzPeaxWKw6Iuy27rU8W2mw5FIcbY2QlQYmejR-bhc6kxg6phtjxJPf9HldKZFLJORA5R5BlqsZTu26ekJD876700WC_-Uy4ph80SO6FrzWcr-ChtVQWI4cx3eIoHFNqi-YhceB-ehJd7XpqHkXTSmiidK3AQdTJ9bo2fgLhR1Cy-7lpkNuXtFu0JIWQi0mLCCFrE99L_FdNva3wWv_x3k3WvX8v',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDhRmotbaXb5zuDMDaqHGl0QfmY20mrLGJcxXvYgeu5W5AD9XYMmEzPeaxWKw6Iuy27rU8W2mw5FIcbY2QlQYmejR-bhc6kxg6phtjxJPf9HldKZFLJORA5R5BlqsZTu26ekJD876700WC_-Uy4ph80SO6FrzWcr-ChtVQWI4cx3eIoHFNqi-YhceB-ehJd7XpqHkXTSmiidK3AQdTJ9bo2fgLhR1Cy-7lpkNuXtFu0JIWQi0mLCCFrE99L_FdNva3wWv_x3k3WvX8v'],
    location: '上海市 · 长宁区',
    tags: ['精力旺盛', '社会化好'],
    story: '哈瑞虽然是哈士奇，但是性格非常温顺，从来不拆家。',
    requirements: ['有足够的活动空间', '每天遛狗2次以上'],
    category: 'dog'
  }
];
