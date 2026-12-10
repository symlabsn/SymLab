// Kits d'interface du laboratoire, un par moteur de simulation.
import kitCircuit from './circuit';
import kitGeometrie from './geometrie';
import kitAmidon from './amidon';
import kitPave from './pave';
import kitGlobe from './globe';
import kitAires from './aires';
import kitBlocs from './blocs';

export const KITS = { [kitCircuit.moteur.id]: kitCircuit, [kitGeometrie.moteur.id]: kitGeometrie, [kitAmidon.moteur.id]: kitAmidon, [kitPave.moteur.id]: kitPave, [kitGlobe.moteur.id]: kitGlobe, [kitAires.moteur.id]: kitAires, [kitBlocs.moteur.id]: kitBlocs };
