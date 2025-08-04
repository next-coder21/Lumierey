// src/store/addressSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction} from '@reduxjs/toolkit';

// Define and export Address interface
export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

// Define and export AddressState interface
export interface AddressState {
  addresses: Address[];
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: AddressState = {
  addresses: [],
  loading: false,
  error: null,
  success: false
};

export const addressSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    fetchAddressesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAddressesSuccess: (state, action: PayloadAction<Address[]>) => {
      state.loading = false;
      state.addresses = action.payload;
    },
    fetchAddressesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    addAddressStart: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    addAddressSuccess: (state, action: PayloadAction<Address>) => {
      state.loading = false;
      state.success = true;
      state.addresses.push(action.payload);
    },
    addAddressFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateAddressStart: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    updateAddressSuccess: (state, action: PayloadAction<Address>) => {
      state.loading = false;
      state.success = true;
      state.addresses = state.addresses.map(address =>
        address.id === action.payload.id ? action.payload : address
      );
    },
    updateAddressFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    deleteAddressStart: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    deleteAddressSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.success = true;
      state.addresses = state.addresses.filter(address => address.id !== action.payload);
    },
    deleteAddressFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setDefaultAddressStart: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    setDefaultAddressSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.success = true;
      state.addresses = state.addresses.map(address => ({
        ...address,
        isDefault: address.id === action.payload
      }));
    },
    setDefaultAddressFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    resetAddressState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    }
  }
});

// Export all action creators
export const { 
  fetchAddressesStart,
  fetchAddressesSuccess,
  fetchAddressesFailure,
  addAddressStart,
  addAddressSuccess,
  addAddressFailure,
  updateAddressStart,
  updateAddressSuccess,
  updateAddressFailure,
  deleteAddressStart,
  deleteAddressSuccess,
  deleteAddressFailure,
  setDefaultAddressStart,
  setDefaultAddressSuccess,
  setDefaultAddressFailure,
  resetAddressState
} = addressSlice.actions;

export default addressSlice.reducer;