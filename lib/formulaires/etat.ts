/* État partagé des formulaires (utilisable côté client et serveur). */
export type EtatFormulaire = {
  statut: "initial" | "erreur" | "envoye";
  message: string;
  erreurs: Record<string, string>;
  valeurs: Record<string, string>;
  reference?: string;
};

export const etatInitial: EtatFormulaire = {
  statut: "initial",
  message: "",
  erreurs: {},
  valeurs: {},
};
