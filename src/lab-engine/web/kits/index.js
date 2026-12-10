// Kits d'interface du laboratoire, un par moteur de simulation.
import kitCircuit from './circuit';
import kitGeometrie from './geometrie';
import kitAmidon from './amidon';

export const KITS = { [kitCircuit.moteur.id]: kitCircuit, [kitGeometrie.moteur.id]: kitGeometrie, [kitAmidon.moteur.id]: kitAmidon };
