type FixedRace = { from_location: string; to_location: string };

/**
 * Libellé d’un forfait : « Paris → Orly » (même prix dans les deux sens, précisé sur la page tarifs).
 * Noms courts (« Aéroport Roissy Charles de Gaulle » → « Roissy-CDG »), comme sur le reste du site.
 */
export const raceLabel = (race: FixedRace): string =>
  `${shortPlace(race.from_location)} → ${shortPlace(race.to_location)}`;
