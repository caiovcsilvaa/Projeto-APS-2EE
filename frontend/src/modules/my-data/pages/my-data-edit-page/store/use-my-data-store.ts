import { create } from 'zustand';
import { PersonalDataFormData } from '../schemas/personal-data-form.schema';

interface MyDataStore {
  personalData: Partial<PersonalDataFormData>;
  setPersonalData: (data: Partial<PersonalDataFormData>) => void;
  reset: () => void;
}

export const useMyDataStore = create<MyDataStore>((set) => ({
  personalData: {},
  setPersonalData: (data) => set((state) => ({ personalData: { ...state.personalData, ...data } })),
  reset: () => set({ personalData: {} }),
}));
