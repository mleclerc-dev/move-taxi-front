type FixedRace = { from_location: string; to_location: string; bidirectional?: boolean | null };

/**
 * Libellé d’un forfait : « Paris ↔ Orly » s’il est valable dans les deux sens (option de l’administration),
 * « Paris → Orly » sinon.
 */
export const raceLabel = (race: FixedRace): string =>
  `${race.from_location} ${race.bidirectional ? "↔" : "→"} ${race.to_location}`;
