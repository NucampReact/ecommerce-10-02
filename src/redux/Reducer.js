const initialState = {
  products: [],
  cart: []
}

function MyReducer(state = initialState, action) {
  // goal: return the "next accumulator" (aka next state);
  
  switch(action.type) {
    case 'SAVE_PRODUCTS':
      return { ...state, products: action.products }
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