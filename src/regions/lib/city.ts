/** Texto exibido para a cidade da edição: "[cidade]" enquanto o JSON da região não tiver a cidade. */
export const CITY_PLACEHOLDER = "[cidade]";

export const cityLabel = (city: string | undefined | null): string => city?.trim() || CITY_PLACEHOLDER;

export const editionLine = (city: string | undefined | null): string => `Edição ${cityLabel(city)}`;
