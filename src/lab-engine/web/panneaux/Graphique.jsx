'use client';
// Graph and Visualization Engine : caractéristique tracée à partir des mesures enregistrées
// par l'élève (jamais de points tout faits), modélisation à la demande, évolution des écrans
// dans le temps. ECharts est chargé seulement quand le graphique s'affiche (rendu SVG léger).
import { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { Download, Eraser, TrendingUp } from 'lucide-react';
import { versCSV } from '@/lab-engine/core/graphes';
import { nombreFr } from '@/lab-engine/core/unites';
import { telecharger } from './TableauMesures';

const COULEURS = ['#1553c1', '#e8740c', '#0a716d', '#7d3fb5', '#c2185b'];
let promesseEcharts = null;

function chargerEcharts() {
  promesseEcharts ??= Promise.all([import('echarts/core'), import('echarts/charts'), import('echarts/components'), import('echarts/renderers')]).then(([core, charts, comps, rendus]) => {
    core.use([charts.ScatterChart, charts.LineChart, comps.GridComponent, comps.TooltipComponent, comps.LegendComponent, rendus.SVGRenderer]);
    return core;
  });
  return promesseEcharts;
}

const AXE = {
  axisLine: { lineStyle: { color: '#8a97a8' } },
  axisLabel: { color: '#4a5568', formatter: (v) => nombreFr(v, Number.isInteger(v) ? 0 : 2) },
  splitLine: { lineStyle: { color: '#e3e8ef' } },
  nameTextStyle: { color: '#1d2430', fontWeight: 700 },
};

function optionsCaracteristique(analyse, modelisation) {
  const xmax = Math.max(1, ...analyse.series.flatMap((s) => s.points.map((p) => p.x)));
  const series = analyse.series.flatMap((s, i) => {
    const couleur = COULEURS[i % COULEURS.length];
    const pts = { type: 'scatter', name: s.nom, data: s.points.map((p) => [p.x, p.y]), symbolSize: 10, itemStyle: { color: couleur } };
    if (!modelisation || !s.modele) return [pts];
    return [
      pts,
      {
        type: 'line',
        name: `Modèle : ${s.modele.etiquette}`,
        data: [
          [0, s.modele.ordonnee ?? 0],
          [xmax * 1.05, (s.modele.ordonnee ?? 0) + s.modele.pente * xmax * 1.05],
        ],
        showSymbol: false,
        lineStyle: { color: couleur, type: 'dashed', width: 2 },
        tooltip: { show: false },
      },
    ];
  });
  return {
    animation: false,
    color: COULEURS,
    grid: { left: 52, right: 18, top: 40, bottom: 46 },
    legend: { top: 0, textStyle: { color: '#1d2430', fontSize: 11 }, type: 'scroll' },
    tooltip: { trigger: 'item', formatter: (p) => `${p.seriesName}<br/>${analyse.axes.x.nom} = ${nombreFr(p.value[0], 1)} ${analyse.axes.x.unite} ; ${analyse.axes.y.nom} = ${nombreFr(p.value[1], 2)} ${analyse.axes.y.unite}` },
    xAxis: { ...AXE, type: 'value', min: 0, name: `${analyse.axes.x.nom} (${analyse.axes.x.unite})`, nameLocation: 'middle', nameGap: 28 },
    yAxis: { ...AXE, type: 'value', min: 0, name: `${analyse.axes.y.nom} (${analyse.axes.y.unite})`, nameLocation: 'end' },
    series,
  };
}

function optionsEvolution(historique) {
  const t0 = historique[0]?.t ?? 0;
  const cles = [...new Set(historique.flatMap((p) => Object.keys(p.v)))];
  const avecA = cles.some((c) => c.endsWith('(A)'));
  return {
    animation: false,
    color: COULEURS,
    grid: { left: 52, right: avecA ? 56 : 18, top: 40, bottom: 46 },
    legend: { top: 0, textStyle: { color: '#1d2430', fontSize: 11 } },
    tooltip: { trigger: 'axis' },
    xAxis: { ...AXE, type: 'value', min: 0, name: 't (s)', nameLocation: 'middle', nameGap: 28 },
    yAxis: [
      { ...AXE, type: 'value', name: 'U (V)', min: 0 },
      { ...AXE, type: 'value', name: 'I (A)', min: 0, splitLine: { show: false } },
    ],
    series: cles.map((c) => ({
      type: 'line',
      name: c,
      yAxisIndex: c.endsWith('(A)') ? 1 : 0,
      showSymbol: false,
      step: 'end',
      data: historique.map((p) => [(p.t - t0) / 1000, p.v[c] ?? null]),
    })),
  };
}

export default function Graphique({ exp, store, evolution = true }) {
  const [onglet, setOnglet] = useState('caracteristique');
  const mesures = useStore(store, (s) => s.mesures);
  const modelisation = useStore(store, (s) => s.modelisation);
  const historique = useStore(store, (s) => s.historique);
  const analyse = useMemo(() => exp.analyse(store.getState()), [exp, store, mesures]); // eslint-disable-line react-hooks/exhaustive-deps
  const boite = useRef(null);
  const graphe = useRef(null);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    let fini = false;
    let observateur = null;
    chargerEcharts().then((ec) => {
      if (fini || !boite.current) return;
      graphe.current = ec.init(boite.current, null, { renderer: 'svg' });
      observateur = new ResizeObserver(() => graphe.current?.resize());
      observateur.observe(boite.current);
      setPret(true);
    });
    return () => {
      fini = true;
      observateur?.disconnect();
      graphe.current?.dispose();
      graphe.current = null;
    };
  }, []);

  useEffect(() => {
    if (!pret || !graphe.current) return;
    graphe.current.setOption(onglet === 'caracteristique' ? optionsCaracteristique(analyse, modelisation) : optionsEvolution(historique), true);
  }, [pret, onglet, analyse, modelisation, historique]);

  useEffect(() => {
    if (onglet !== 'evolution') return undefined;
    store.getState().echantillonner();
    const id = setInterval(() => store.getState().echantillonner(), 1000);
    return () => clearInterval(id);
  }, [onglet, store]);

  const nbPoints = analyse.series.reduce((n, s) => n + s.points.length, 0);
  return (
    <div className="gr">
      <div className="gr-onglets" role="tablist" aria-label="Graphiques">
        <button type="button" role="tab" aria-selected={onglet === 'caracteristique'} className={onglet === 'caracteristique' ? 'is-on' : ''} onClick={() => setOnglet('caracteristique')}>
          {analyse.axes.y.nom} = f({analyse.axes.x.nom})
        </button>
        {evolution && (
          <button type="button" role="tab" aria-selected={onglet === 'evolution'} className={onglet === 'evolution' ? 'is-on' : ''} onClick={() => setOnglet('evolution')}>
            Évolution dans le temps
          </button>
        )}
      </div>
      <div
        ref={boite}
        className="gr-zone"
        role="img"
        aria-label={onglet === 'caracteristique' ? `Graphique ${analyse.axes.y.nom} en fonction de ${analyse.axes.x.nom} : ${nbPoints} point(s) mesuré(s)` : 'Évolution des valeurs lues sur les écrans'}
      />
      {onglet === 'caracteristique' && nbPoints === 0 && <p className="gr-vide">Les points apparaissent ici à chaque mesure enregistrée.</p>}
      <div className="gr-actions">
        {onglet === 'caracteristique' ? (
          <button type="button" className="lb-btn" disabled={nbPoints < 2} onClick={() => store.getState().modeliser()}>
            <TrendingUp size={16} aria-hidden="true" /> Modéliser
          </button>
        ) : (
          <>
            <button type="button" className="lb-btn lb-btn--clair" onClick={() => store.setState({ historique: [] })}>
              <Eraser size={16} aria-hidden="true" /> Réinitialiser la courbe
            </button>
            <button
              type="button"
              className="lb-lien"
              onClick={() => {
                const t0 = historique[0]?.t ?? 0;
                const cles = [...new Set(historique.flatMap((p) => Object.keys(p.v)))];
                telecharger(`${exp.id}-evolution.csv`, versCSV(['t (s)', ...cles], historique.map((p) => [nombreFr((p.t - t0) / 1000, 0), ...cles.map((c) => (p.v[c] === null || p.v[c] === undefined ? '' : nombreFr(p.v[c], 4)))])));
              }}
            >
              <Download size={15} aria-hidden="true" /> CSV
            </button>
          </>
        )}
      </div>
      {onglet === 'caracteristique' && modelisation && analyse.interpretation.length > 0 && (
        <ul className="gr-lecture">
          {analyse.interpretation.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
