import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem(state, action) {
      const incoming = action.payload;
      const existing = state.items.find((i) => i.name === incoming.name);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          name: incoming.name,
          image: incoming.image,
          cost: incoming.cost,
          quantity: 1,
        });
      }
    },

    removeItem(state, action) {
      const name = action.payload;
      state.items = state.items.filter((i) => i.name !== name);
    },

    updateQuantity(state, action) {
      const { name, quantity } = action.payload;
      const item = state.items.find((i) => i.name === name);
      if (item) {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
