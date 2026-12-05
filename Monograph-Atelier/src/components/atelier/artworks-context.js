import { createContext, useContext } from "react";

export const ArtworksContext = createContext(null);

export function useArtworks() {
  const context = useContext(ArtworksContext);
  if (!context) throw new Error("useArtworks must be used inside ArtworksProvider");
  return context;
}
