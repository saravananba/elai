export type Category = 'Tiffin' | 'Rice' | 'Sides' | 'Sweets & drinks';

export type ArtKind =
  | 'idly' | 'dosa' | 'masalaDosa' | 'poori' | 'pongal' | 'puliyodarai' | 'temple'
  | 'sambarRice' | 'lemonRice' | 'curdRice' | 'uttapam' | 'upma' | 'parotta'
  | 'vada' | 'sambar' | 'kesari' | 'sweetPongal' | 'coffee';

export type MenuItem = {
  id: ArtKind;
  name: string;
  tamil: string;
  about: string;
  price: number;
  category: Category;
  /** Other spellings people search for. */
  also?: string;
};

export const categories: Category[] = ['Tiffin', 'Rice', 'Sides', 'Sweets & drinks'];

export const menu: MenuItem[] = [
  { id: 'idly', name: 'Idly', tamil: 'இட்லி', about: 'Three steamed idlies with coconut chutney and sambar', price: 45, category: 'Tiffin', also: 'idli' },
  { id: 'dosa', name: 'Plain dosa', tamil: 'தோசை', about: 'Crisp rice and lentil crepe with two chutneys', price: 60, category: 'Tiffin', also: 'dosai thosai' },
  { id: 'masalaDosa', name: 'Masala dosa', tamil: 'மசாலா தோசை', about: 'Ghee-roasted dosa filled with potato masala', price: 85, category: 'Tiffin', also: 'dosai' },
  { id: 'poori', name: 'Poori masala', tamil: 'பூரி மசாலா', about: 'Two puffed pooris with soft potato masala', price: 70, category: 'Tiffin', also: 'puri' },
  { id: 'pongal', name: 'Ven pongal sambar', tamil: 'வெண்பொங்கல் சாம்பார்', about: 'Rice and moong dal with ghee, pepper and cashew, served with sambar', price: 75, category: 'Tiffin', also: 'venpongal' },
  { id: 'uttapam', name: 'Onion uttapam', tamil: 'வெங்காய ஊத்தப்பம்', about: 'Thick, soft dosa topped with onion and green chilli', price: 80, category: 'Tiffin', also: 'oothappam uthappam' },
  { id: 'upma', name: 'Rava upma', tamil: 'ரவா உப்புமா', about: 'Roasted semolina with mustard, curry leaves and ginger', price: 50, category: 'Tiffin', also: 'uppuma' },
  { id: 'parotta', name: 'Parotta with salna', tamil: 'பரோட்டா சால்னா', about: 'Two flaky layered parottas with vegetable salna', price: 80, category: 'Tiffin', also: 'paratha barotta' },
  { id: 'puliyodarai', name: 'Puliyodarai', tamil: 'புளியோதரை', about: 'Tamarind rice with peanuts, sesame and dried chilli', price: 70, category: 'Rice', also: 'puliyodurai puliyodharai tamarind rice puliogare' },
  { id: 'temple', name: 'Temple sadham', tamil: 'கோவில் சாதம்', about: 'Temple-style rice with pepper, cumin, ghee and curry leaves', price: 75, category: 'Rice', also: 'kovil sadam prasadam' },
  { id: 'sambarRice', name: 'Sambar sadham', tamil: 'சாம்பார் சாதம்', about: 'Rice cooked soft in sambar with vegetables and ghee', price: 80, category: 'Rice', also: 'sadam bisi bele' },
  { id: 'lemonRice', name: 'Lemon sadham', tamil: 'எலுமிச்சை சாதம்', about: 'Bright lemon rice with peanuts and turmeric', price: 65, category: 'Rice', also: 'sadam rice' },
  { id: 'curdRice', name: 'Curd sadham', tamil: 'தயிர் சாதம்', about: 'Cool curd rice with mustard, ginger and pomegranate', price: 60, category: 'Rice', also: 'thayir sadam' },
  { id: 'vada', name: 'Medu vada', tamil: 'மெது வடை', about: 'Two crisp urad dal vadas with coconut chutney', price: 50, category: 'Sides', also: 'vadai' },
  { id: 'sambar', name: 'Extra sambar', tamil: 'சாம்பார்', about: 'A bowl of small-onion sambar', price: 25, category: 'Sides' },
  { id: 'kesari', name: 'Rava kesari', tamil: 'ரவா கேசரி', about: 'Saffron semolina sweet with ghee and cashew', price: 55, category: 'Sweets & drinks' },
  { id: 'sweetPongal', name: 'Sakkarai pongal', tamil: 'சர்க்கரை பொங்கல்', about: 'Jaggery and rice pudding with cardamom', price: 65, category: 'Sweets & drinks', also: 'sweet chakkarai' },
  { id: 'coffee', name: 'Filter coffee', tamil: 'ஃபில்டர் காபி', about: 'Strong decoction with frothed milk', price: 35, category: 'Sweets & drinks', also: 'kaapi' },
];

export const itemById = (id: string) => menu.find((m) => m.id === id);
