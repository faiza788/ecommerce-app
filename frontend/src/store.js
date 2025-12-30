import { configureStore, createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: [],
  reducers: {
    setProducts(state, action) {
      return action.payload;
    },
    addProductLocal(state, action) {
      state.push(action.payload);
    },
  },
});

const uiSlice = createSlice({
  name: "ui",
  initialState: { currentPage: "display" },
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
});

const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    ui: uiSlice.reducer,
  },
});

// persist products to localStorage
store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem("products", JSON.stringify(state.products));
  } catch (e) {
    // ignore
  }
});

export const { addProductLocal, setProducts } = productsSlice.actions;
export const { setCurrentPage } = uiSlice.actions;
export default store;
