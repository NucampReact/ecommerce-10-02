import Blaziken from '../images/blaziken.jpg';
import Charizard from '../images/charzard.jpg';
import Eevee from '../images/eevee.jpg';

const defaultProducts = [
  {
    title: 'Charizard',
    image: Charizard,
    description: 'The best card in Pokemon',
    price: 400,
    inventoryCount: 3
  },
  {
    title: 'Eevee',
    image: Eevee,
    description: 'Cool card, you must have it',
    price: 40,
    inventoryCount: 10
  },
  {
    title: 'Blaziken',
    image: Blaziken,
    description: 'Hard to pronounce card, but cool',
    price: 2000,
    inventoryCount: 2
  },
  {
    title: 'Pikachu',
    image: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/XY1/XY1_EN_42.png',
    description: 'A pikachu card',
    price: 25,
    inventoryCount: 3
  },
  {
    title: 'Mewtwo',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRTsbOQJoWUfLLuJf9szZEMTT0R29DboaTqZRwK1oS35fVNf9GJUDPjCLjQCGXtmx3QGXfybx8vQFA2Id9D5w_sjes038Enkg',
    description: 'A powerful psychic Pokémon with legendary status',
    price: 1500,
    inventoryCount: 1
  },
  {
    title: 'Gengar',
    image: 'https://tcgplayer-cdn.tcgplayer.com/product/106521_in_1000x1000.jpg',
    description: 'A spooky ghost Pokémon loved by many fans',
    price: 350,
    inventoryCount: 4
  },
  {
    title: 'Snorlax',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR7J-rc74lFtRbY-2dyTVDNJoTHLBQahYbugJ26ZZFS6lJ7iS_9yQhGTDBlRFEUEdY-edzaPn1_zCF_EIqGlx20sJ4kstIi5A',
    description: 'A massive Pokémon that loves to eat and sleep',
    price: 120,
    inventoryCount: 6
  },
  {
    title: 'Lucario',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSRt5jI42GOkH4fky4wXOhmdePxho7WwLhnGOdzeVrZK20hSyy5C4KwJiW5ENzvXhpcHrAmbVHAGOZDjWvAW2-YnVmOAxLR',
    description: 'A disciplined fighter with aura-based attacks',
    price: 275,
    inventoryCount: 5
  },
  {
    title: 'Dragonite',
    image: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/SM11/SM11_EN_151.png',
    description: 'A friendly but extremely strong dragon Pokémon',
    price: 800,
    inventoryCount: 2
  },
  {
    title: 'Greninja',
    image: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/XY1/XY1_EN_41.png',
    description: 'A fast ninja Pokémon with stealthy attacks',
    price: 450,
    inventoryCount: 4
  },
  {
    title: 'Gyarados',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ0pHLxnUZg2FEoFUzaKUVbO9ldRfN1bgZYaLznAYlhD4IqZL6zVyOsjYEmSglJkOAZJWVpwjp0CLnuxYCOw6tmFezOCtC5',
    description: 'A fearsome water Pokémon known for its rage',
    price: 600,
    inventoryCount: 3
  },
  {
    title: 'Umbreon',
    image: 'https://dacardworld1.imgix.net/101975.jpg?auto=format%2Ccompress&fm=jpg&h=1800&ixlib=php-3.3.1&w=1800&s=7f4eb18a679f4442b86dcf06ecf471a3',
    description: 'A dark evolution of Eevee that thrives at night',
    price: 220,
    inventoryCount: 7
  },
  {
    title: 'Espeon',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQY2EjpTpAn7lbi74Cb-LLpyF3ikTt9LUR3rVvOAx8fo-wkR49YUEhjlmXWtyk1XdINNNgwVO-ulxOvwrajH5T-jQNXW3omaA',
    description: 'A psychic evolution of Eevee with sharp focus',
    price: 210,
    inventoryCount: 6
  },
  {
    title: 'Rayquaza',
    image: 'https://m.media-amazon.com/images/I/51+X-7dM9sL._AC_UF894,1000_QL80_.jpg',
    description: 'A legendary dragon that controls the skies',
    price: 3000,
    inventoryCount: 1
  },
  {
    title: 'Sylveon',
    image: 'https://cdn.shopify.com/s/files/1/0356/9149/5559/files/Screen_Shot_2022-06-28_at_9.02.13_PM_480x480.png?v=1656464554',
    description: 'A fairy-type Eevee evolution with charm',
    price: 190,
    inventoryCount: 8
  },
  {
    title: 'Machamp',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT2_7s6KX2y1090eg5W9s3rp-WmXoKcxY9Dy-OAXm1RUGu_NYcNARPW8UFkIaW3Hi9vKJKCejMSHpqeOBOnQDTomi_brB0m',
    description: 'A muscular Pokémon with incredible strength',
    price: 180,
    inventoryCount: 5
  },
  {
    title: 'Alakazam',
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSRsJrdet_kU9QaV1_zn1gHpFCfWKAh49F4mvhC68xSWn65mztqevm4iD13Jq7lh3hYrNI9tZk56hbG-Tb3TjI-_5jWqNrSI3zqs4djY-vT',
    description: 'A psychic Pokémon with extreme intelligence',
    price: 320,
    inventoryCount: 3
  },
  {
    title: 'Scizor',
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQcWIBlHC_jDeRiw9xooWPtNEhRzy1rLBLpEilfDS4_CzZnr5lT_rVbgYSjljuFGbh5Y3D5dRiMYWutkIgb_WmeG7HLsJRA-Q',
    description: 'A steel-type Pokémon with razor-sharp claws',
    price: 260,
    inventoryCount: 4
  },
  {
    title: 'Tyranitar',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRXFJ1aKI0t38riPJ_Wwz6C9PR027bbN3XohpYLv18BIhzH_kxHnZyrqrs-Ai0yEA1wfyBnmNRwjLlGg0RlRfRTUT01RBV71DPH68Axsz8',
    description: 'A destructive dark Pokémon with immense power',
    price: 950,
    inventoryCount: 2
  },
  {
    title: 'Infernape',
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQrFn5tfqcr9JVttuqWVdq9rmpUkFa4JF5-TgYnPD6rDIqHFbdIhb4DFXH_-wHIhLHYHRERw48jIvRLrI-h76MYPEJBm418',
    description: 'A fiery fighter Pokémon with blazing speed',
    price: 400,
    inventoryCount: 3
  },
  {
    title: 'Lapras',
    image: 'https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/XY1/XY1_EN_35.png',
    description: 'A gentle water Pokémon that carries people across seas',
    price: 300,
    inventoryCount: 5
  },
  {
    title: 'Mimikyu',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSpZ1XLzo_HzZuC90uVXR-UEYzXaNkM0vuzSVFVpVXKSNTRLKBPgzhDFnIB2CSL4SxNI_Dne0tyrJrUD2sZ8NcIEMR5JUvS2w',
    description: 'A mysterious Pokémon hiding under a disguise',
    price: 275,
    inventoryCount: 6
  },
  {
    title: 'Zoroark',
    image: 'https://tools.toywiz.com/_images/_webp/_products/lg/pokemonshroudedfable032.webp',
    description: 'A tricky dark Pokémon that creates illusions',
    price: 340,
    inventoryCount: 4
  },
  {
    title: 'Arcanine',
    image: 'https://tcgplayer-cdn.tcgplayer.com/product/632851_in_1000x1000.jpg',
    description: 'A legendary fire Pokémon known for loyalty and speed',
    price: 500,
    inventoryCount: 3
  }
]

const initialState = {
  products: defaultProducts,
  cart: []
}

function MyReducer(state = initialState, action) {
  // goal: return the "next accumulator" (aka next state);
  console.log('action is', action);
  console.log('state is', state);
  
  switch(action.type) {
    case 'ADD_PRODUCT':
      // Add the newProduct to the products array
      const newProducts = [...state.products, action.newProduct];
      return { ...state, products: newProducts };
    case 'ADD_TO_CART':
      // Add item to cart array
      const newCart = [...state.cart, action.addedProduct];
      return { ...state, cart: newCart };
    default:
      return initialState;
  }
};

export default MyReducer;