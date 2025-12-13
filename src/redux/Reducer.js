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