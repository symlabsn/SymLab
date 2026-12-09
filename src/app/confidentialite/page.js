import Footer from '@/components/Footer';
import EffacerDonnees from './EffacerDonnees';

export const metadata = {
  title: 'Confidentialité · SymLab',
  description:
    'Ce que SymLab enregistre : rien sur un serveur, quelques données sur l’appareil de l’élève, une mesure d’audience sans cookie.',
};

// Inventaire factuel de ce que fait le code aujourd'hui (décembre 2026). La carte
// détaillée des données est dans docs/security/privacy-data-map.md. Cette page ne tire
// aucune conclusion juridique : elle sera relue par un juriste avant l'ouverture des comptes.
const SUR_APPAREIL = [
  ['Cahier de labo', 'symlab-labo-v1', 'Prénom et classe si l’élève les écrit, enquêtes, mesures, comptes rendus'],
  ['Progrès du collège', 'symlab-college-v1', 'Points d’expérience, badges, chapitres terminés, simulations ouvertes'],
  ['Défis et points', 'symlab_gamification', 'Points et badges des défis'],
  ['Progression dans les chapitres', 'symlab-bibliotheque-v1', 'Date d’ouverture des chapitres, exercices réussis, meilleur score aux quiz, chapitres marqués comme terminés, réponses écrites dans les fiches d’activité (hypothèses, tableaux, observations, conclusions)'],
  ['Notes de simulation', 'notes_…', 'Notes écrites par l’élève dans une simulation'],
  ['Ancienne fiche d’accueil', 'symlab_user_data', 'Prénom, nom et classe saisis dans l’ancienne fenêtre d’accueil (retirée en décembre 2026), si l’appareil les garde encore'],
];

export default function ConfidentialitePage() {
  return (
    <>
      <div className="rub">
        <header className="rub-tete">
          <p className="eyebrow">Données personnelles</p>
          <h1>Confidentialité</h1>
          <p>SymLab s’adresse à des élèves mineurs : nous collectons le moins possible, et vous pouvez tout effacer.</p>
        </header>

        <section className="rub-section" aria-labelledby="conf-compte">
          <h2 id="conf-compte">Pas de compte, pas de serveur</h2>
          <p>
            Le site ne demande ni compte, ni numéro de téléphone, ni adresse électronique. Aucune donnée d’élève n’est
            envoyée à un serveur SymLab : tout ce qui suit reste dans le navigateur de l’appareil utilisé.
          </p>
        </section>

        <section className="rub-section" aria-labelledby="conf-appareil">
          <h2 id="conf-appareil">Ce qui est enregistré sur l’appareil</h2>
          <div className="rub-carte" style={{ overflowX: 'auto' }}>
            <table className="conf-table">
              <thead>
                <tr>
                  <th scope="col">Quoi</th>
                  <th scope="col">Clé du navigateur</th>
                  <th scope="col">Contenu</th>
                </tr>
              </thead>
              <tbody>
                {SUR_APPAREIL.map(([quoi, cle, contenu]) => (
                  <tr key={cle}>
                    <td>{quoi}</td>
                    <td>
                      <code>{cle}</code>
                    </td>
                    <td>{contenu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <EffacerDonnees />
        </section>

        <section className="rub-section" aria-labelledby="conf-audience">
          <h2 id="conf-audience">Mesure d’audience</h2>
          <p>
            Le site compte ses pages vues avec Vercel Web Analytics. D’après{' '}
            <a href="https://vercel.com/docs/analytics/privacy-policy" className="underline" rel="noopener noreferrer" target="_blank">
              la documentation de Vercel
            </a>
            , cet outil n’utilise pas de cookie, ne garde pas l’adresse IP et ne montre que des chiffres agrégés ; le
            visiteur est reconnu par une empreinte qui change chaque jour.
          </p>
        </section>

        <section className="rub-section" aria-labelledby="conf-droits">
          <h2 id="conf-droits">Vos questions et vos droits</h2>
          <p>
            Pour toute question sur vos données ou celles de votre enfant, écrivez à{' '}
            <a href="mailto:contact@symlab.sn" className="underline">
              contact@symlab.sn
            </a>
            .
          </p>
          <p className="rub-note">
            Avant l’ouverture des comptes, SymLab fera relire cette page par un juriste et accomplira les démarches
            prévues par la loi sénégalaise sur les données personnelles auprès de la Commission de protection des données
            personnelles (CDP).
          </p>
        </section>
      </div>
      <Footer />
    </>
  );
}
