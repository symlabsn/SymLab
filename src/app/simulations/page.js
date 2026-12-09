'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { simulationsCurriculum, simulationMetadata } from './curriculum';
import { EtatVide } from '@/components/etats/Etats';
import { Search, Filter, Clock, Play, FlaskConical } from 'lucide-react';


export default function SimulationsPage() {
    const [selectedLevel, setSelectedLevel] = useState('college');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState(null);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedGrade, setSelectedGrade] = useState(null);

    useEffect(() => {
        setSelectedGrade(null);
    }, [selectedLevel]);


    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const levelParam = urlParams.get('level');
        if (levelParam && (levelParam === 'college' || levelParam === 'lycee')) {
            setSelectedLevel(levelParam);
        }

        const hash = window.location.hash;
        if (hash) {
            const id = hash.replace('#', '');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    element.classList.add('sim-repere');
                    setTimeout(() => {
                        element.classList.remove('sim-repere');
                    }, 2000);
                }
            }, 300);
        }
    }, []);

    const currentCurriculum = simulationsCurriculum[selectedLevel];

    const getAllSimulations = () => {
        const allSims = [];

        Object.entries(currentCurriculum.levels).forEach(([levelKey, levelData]) => {
            Object.entries(levelData.subjects).forEach(([subjectKey, subjectData]) => {
                subjectData.simulations.forEach(sim => {
                    allSims.push({
                        ...sim,
                        level: levelData.title,
                        gradeKey: levelKey,
                        subject: subjectData.title,
                        subjectKey
                    });
                });
            });
        });

        return allSims.filter(sim => {
            const matchesSearch = sim.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                sim.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDifficulty = !selectedDifficulty || sim.difficulty === selectedDifficulty;
            const matchesSubject = !selectedSubject || sim.subjectKey === selectedSubject;
            const matchesGrade = !selectedGrade || sim.gradeKey === selectedGrade;

            return matchesSearch && matchesDifficulty && matchesSubject && matchesGrade;
        });
    };

    const filteredSimulations = getAllSimulations();

    return (
        <div className="rub">
            <header className="rub-tete">
                <p className="eyebrow">Laboratoire</p>
                <h1>Simulations 3D</h1>
                <p>Des expériences à manipuler, rangées par classe et par matière, du collège au lycée.</p>
            </header>

            <p className="rub-note" style={{ marginTop: 20 }}>
                Ces simulations n’ont pas encore été relues par un enseignant de la matière. Si une valeur ou un
                comportement te paraît faux, signale-le à <a href="mailto:contact@symlab.sn" className="underline">contact@symlab.sn</a>.
            </p>

            <section className="rub-section" aria-label="Filtres">
                <div className="chips" role="group" aria-label="Cycle">
                    {Object.entries(simulationsCurriculum).map(([key, data]) => (
                        <button
                            key={key}
                            type="button"
                            className="chip"
                            aria-pressed={selectedLevel === key}
                            onClick={() => setSelectedLevel(key)}
                        >
                            {data.title}
                        </button>
                    ))}
                </div>
                <div className="chips" role="group" aria-label="Classe">
                    <button type="button" className="chip" aria-pressed={!selectedGrade} onClick={() => setSelectedGrade(null)}>
                        Toutes les classes
                    </button>
                    {Object.entries(currentCurriculum.levels).map(([key, data]) => (
                        <button
                            key={key}
                            type="button"
                            className="chip"
                            aria-pressed={selectedGrade === key}
                            onClick={() => setSelectedGrade(key)}
                        >
                            {data.title}
                        </button>
                    ))}
                </div>
                <div className="sim-filtres">
                    <label className="sim-champ">
                        <Search size={18} aria-hidden="true" />
                        <span className="sr-only">Rechercher une simulation</span>
                        <input
                            type="search"
                            placeholder="Rechercher une simulation…"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input-sym"
                        />
                    </label>
                    <label className="sim-champ">
                        <Filter size={16} aria-hidden="true" />
                        <span className="sr-only">Matière</span>
                        <select
                            value={selectedSubject || ''}
                            onChange={(e) => setSelectedSubject(e.target.value || null)}
                            className="input-sym"
                        >
                            <option value="">Toutes les matières</option>
                            {simulationMetadata.subjects.map((subj) => (
                                <option key={subj.id} value={subj.id}>
                                    {subj.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
                <p className="sim-compte" aria-live="polite">
                    <FlaskConical size={16} aria-hidden="true" />
                    <b>{filteredSimulations.length}</b> simulation{filteredSimulations.length > 1 ? 's' : ''}
                    {searchQuery ? <> pour « {searchQuery} »</> : null}
                </p>
            </section>

            {filteredSimulations.length === 0 ? (
                <EtatVide
                    titre="Aucune simulation ne correspond"
                    texte="Change de classe ou de matière, ou essaie un autre mot."
                />
            ) : (
                <ul className="sim-grille">
                    {filteredSimulations.map((sim, index) => (
                        <li key={`${sim.id}-${index}`}>
                            <Link id={sim.id} href={`/simulations/${sim.id}`} className="sim-carte">
                                <div className="sim-visuel">
                                    {sim.image ? (
                                        <Image src={sim.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                                    ) : (
                                        <span aria-hidden="true">{sim.icon}</span>
                                    )}
                                </div>
                                <div className="sim-corps">
                                    <div className="sim-tags">
                                        <span className="pill">{sim.level}</span>
                                        <span className="pill">{sim.subject}</span>
                                    </div>
                                    <h2 className="sim-titre">{sim.title}</h2>
                                    <p className="sim-texte">{sim.description}</p>
                                    <div className="sim-pied">
                                        <span>
                                            <Clock size={14} aria-hidden="true" /> {sim.duration}
                                        </span>
                                        <span className="btn-sym btn-sym-primary btn-sym-sm">
                                            <Play size={14} aria-hidden="true" /> Lancer
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
