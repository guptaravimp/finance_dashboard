import { create } from "zustand";
import { persist } from "zustand/middleware"


const useStore = create(
    persist(
        (set, get) => ({
            widgets: [],
            addWidget: (widget) =>
                set((state) => ({
                    widgets: [...state.widgets, widget]
                })),

            setWidgets:(widget)=>set({widget}),
        }),

        {
            name: "widget-storage", // key in localStorage
            getStorage: () => localStorage,
        }
    )
)

export default useStore;