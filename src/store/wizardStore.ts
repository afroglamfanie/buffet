import { create } from "zustand";

interface WizardState {
  isOpen: boolean;
  step: number;
  data: {
    eventType: string;
    guests: string;
    date: string;
    location: string;
    services: string[];
    name: string;
  };
  openWizard: () => void;
  closeWizard: () => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (data: Partial<WizardState["data"]>) => void;
  reset: () => void;
}

export const useWizardStore = create<WizardState>((set) => ({
  isOpen: false,
  step: 1,
  data: {
    eventType: "",
    guests: "",
    date: "",
    location: "",
    services: [],
    name: "",
  },
  openWizard: () => set({ isOpen: true }),
  closeWizard: () => set({ isOpen: false }),
  setStep: (step) => set({ step }),
  nextStep: () => set((state) => ({ step: state.step < 8 ? state.step + 1 : state.step })),
  prevStep: () => set((state) => ({ step: state.step > 1 ? state.step - 1 : state.step })),
  updateData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
  reset: () => set({
    step: 1,
    data: {
      eventType: "",
      guests: "",
      date: "",
      location: "",
      services: [],
      name: "",
    }
  }),
}));
