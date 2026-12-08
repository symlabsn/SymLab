'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { courses } from './courseData';
import { math6eData } from './data/math6e';
import { math5eData } from './data/math5e';
import { math4eData } from './data/math4e';
import { math3eData } from './data/math3e';
import { pc4eData } from './data/pc4e';
import { pc3eData } from './data/pc3e';
import { svt6eData } from './data/svt6e';
import { svt5eData } from './data/svt5e';
import { svt4eData } from './data/svt4e';
import { svt3eData } from './data/svt3e';
import { phys2sData } from './data/phys2s';
import { phys1sData } from './data/phys1s';
import { chimie2sData } from './data/chimie2s';
import { chimie1sData } from './data/chimie1s';
import { entrainement2sData } from './data/entrainement2s';
import { entrainement1sData } from './data/entrainement1s';
import { math2sData } from './data/math2s';
import { math1sData } from './data/math1s';
import { svt2sData } from './data/svt2s';
import { svt1sData } from './data/svt1s';
import { mathTsData } from './data/mathTs';
import { svtTsData } from './data/svtTs';
import { physTsData } from './data/physTs';
import { chimieTsData } from './data/chimieTs';
import { BookOpen, Download, Eye, ChevronRight, GraduationCap, Atom, Calculator, Dna, CheckCircle, XCircle, Menu, ArrowLeft, X, ChevronDown, ChevronUp, Home, Book, Layers, Settings, Play } from 'lucide-react';
import 'katex/dist/katex.min.css';
import './lecon.css';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';


import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

// Helper to strip indentation from template literals to avoid Markdown code block detection
const stripIndentation = (str) => {
    if (!str) return '';
    // Remove the first line if it's empty (common in template literals)
    const lines = str.split('\n');
    if (lines.length > 0 && lines[0].trim() === '') {
        lines.shift();
    }

    // Find minimum indentation of non-empty lines
    let minIndent = Infinity;
    lines.forEach(line => {
        if (line.trim().length > 0) {
            const indent = line.match(/^\s*/)[0].length;
            if (indent < minIndent) minIndent = indent;
        }
    });

    if (minIndent === Infinity) return str;

    // Remove that indentation from all lines
    return lines.map(line => {
        if (line.length >= minIndent) {
            return line.slice(minIndent);
        }
        return line;
    }).join('\n');
};

const levels = ['6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale'];
const subjects = ['Tous', 'Mathématiques', 'Physique-Chimie', 'SVT', 'Programmation'];
const getAvailableSubjects = (level) => {
    switch (level) {
        case '6ème':
        case '5ème':
            return ['Tous', 'Mathématiques', 'SVT'];
        case '4ème':
        case '3ème':
            return ['Tous', 'Mathématiques', 'Physique-Chimie', 'SVT'];
        case 'Seconde':
            return ['Tous', 'Mathématiques', 'Physique-Chimie', 'SVT', 'Programmation'];
        case 'Première':
        case 'Terminale':
            return ['Tous', 'Mathématiques', 'Physique-Chimie', 'SVT'];
        default:
            return ['Tous', 'Mathématiques', 'Physique-Chimie', 'SVT'];
    }
};


// Map course IDs to their structured data if available
const structuredCourses = {
    'math-6e': math6eData,
    'math-5e': math5eData,
    'math-4e': math4eData,
    'math-3e': math3eData,
    'pc-4e': pc4eData,
    'pc-3e': pc3eData,
    'svt-6e': svt6eData,
    'svt-5e': svt5eData,
    'svt-4e': svt4eData,
    'svt-3e': svt3eData,
    'phys-2s': phys2sData,
    'phys-1s': phys1sData,
    'chimie-2s': chimie2sData,
    'chimie-1s': chimie1sData,
    'entrainement-2s': entrainement2sData,
    'entrainement-1s': entrainement1sData,
    'math-2s': math2sData,
    'math-1s': math1sData,
    'svt-2s': svt2sData,
    'svt-1s': svt1sData,
    'math-ts': mathTsData,
    'svt-ts': svtTsData,
    'phys-ts': physTsData,
    'chimie-ts': chimieTsData
};

function CoursesContent() {
    const [activeLevel, setActiveLevel] = useState('6ème');
    const [activeSubject, setActiveSubject] = useState('Tous');

    useEffect(() => {
        const allowed = getAvailableSubjects(activeLevel);
        if (activeSubject !== 'Tous' && !allowed.includes(activeSubject)) {
            setActiveSubject('Tous');
        }
    }, [activeLevel, activeSubject]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const searchParams = useSearchParams();
    const router = useRouter();

    // ... (rest of state)

    // Structured Course State
    const [activeChapter, setActiveChapter] = useState(null);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizResults, setQuizResults] = useState({});
    const [showExercises, setShowExercises] = useState(false);

    // États Mobile
    const [isMobile, setIsMobile] = useState(false);
    const [showMobileChapters, setShowMobileChapters] = useState(false);

    // TTS State
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [selectedVoice, setSelectedVoice] = useState(null);
    const [frenchVoices, setFrenchVoices] = useState([]);
    const speechRef = useRef(null);
    const contentScrollRef = useRef(null);
    const contentCardRef = useRef(null);

    // Nouveau chapitre : on revient en haut de la leçon (dans le panneau sur grand écran,
    // dans la page sur téléphone et tablette).
    const activeChapterId = activeChapter?.id;
    useEffect(() => {
        if (!activeChapterId) return;
        if (contentScrollRef.current) contentScrollRef.current.scrollTop = 0;
        if (window.innerWidth < 1024 && contentCardRef.current) {
            const top = contentCardRef.current.getBoundingClientRect().top + window.scrollY - 80;
            if (window.scrollY > top) window.scrollTo({ top });
        }
    }, [activeChapterId]);

    const goToChapter = (chapter) => {
        if (!chapter) return;
        setActiveChapter(chapter);
        setShowExercises(false);
    };

    // Haut de page à l'ouverture + détection téléphone. (L'ancien masquage de la barre au
    // défilement ramenait la page en haut à chaque mouvement et n'était affiché nulle part.)
    useEffect(() => {
        window.scrollTo(0, 0);
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Charger les voix françaises (fr-FR uniquement)
    useEffect(() => {
        const loadVoices = () => {
            const voices = window.speechSynthesis?.getVoices() || [];
            const french = voices.filter(v => v.lang === 'fr-FR' || v.lang === 'fr_FR');
            setFrenchVoices(french);
            if (french.length > 0 && !selectedVoice) {
                const googleFr = french.find(v => v.name.includes('Google')) || french[french.length - 1];
                setSelectedVoice(googleFr);
            }
        };
        loadVoices();
        window.speechSynthesis?.addEventListener('voiceschanged', loadVoices);
        return () => window.speechSynthesis?.removeEventListener('voiceschanged', loadVoices);
    }, [selectedVoice]);

    // Nettoyer le texte pour TTS - Lecture intelligente maths et sciences
    const cleanTextForSpeech = (text) => {
        if (!text) return '';

        let result = text
            // === FILTRAGE STRICT ICÔNES ET FLÈCHES ===
            .replace(/[\u{1F600}-\u{1F64F}]/gu, '') // Emoticons
            .replace(/[\u{1F300}-\u{1F5FF}]/gu, '') // Misc Symbols and Pictographs
            .replace(/[\u{1F680}-\u{1F6FF}]/gu, '') // Transport and Map
            .replace(/[\u{1F900}-\u{1F9FF}]/gu, '') // Supplemental Symbols
            .replace(/[\u{2600}-\u{27BF}]/gu, '')   // Misc Symbols
            .replace(/[\u{2190}-\u{21FF}]/gu, '')   // Arrows (Unicode)
            .replace(/[\u{2B00}-\u{2BFF}]/gu, '')   // Misc Symbols and Arrows
            .replace(/→/g, '')                      // Flèche simple
            .replace(/⇒/g, ' implique ')
            .replace(/↔/g, ' équivaut à ')
            .replace(/⇔/g, ' équivaut à ')

            // Supprimer blocs de code et formatage
            .replace(/```[\s\S]*?```/g, '. ')
            .replace(/`([^`]+)`/g, '$1')
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/\*([^*]+)\*/g, '$1')
            .replace(/#{1,6}\s*/g, '')
            .replace(/\$/g, '');

        // === ENSEMBLES DE NOMBRES (LaTeX) ===
        result = result
            .replace(/\\mathbb\{R\}/g, " l'ensemble des nombres réels ")
            .replace(/\\mathbb\{N\}/g, " l'ensemble des entiers naturels ")
            .replace(/\\mathbb\{Z\}/g, " l'ensemble des entiers relatifs ")
            .replace(/\\mathbb\{Q\}/g, " l'ensemble des nombres rationnels ")
            .replace(/\\mathbb\{C\}/g, " l'ensemble des nombres complexes ")
            .replace(/\\mathbb\{D\}/g, " l'ensemble des nombres décimaux ");

        // === VALEURS ABSOLUES ===
        // LaTeX: \left| x \right| ou |x|
        result = result.replace(/\\left\|([^|]+)\\right\|/g, ' valeur absolue de $1 ');
        result = result.replace(/\|([^|]+)\|/g, ' valeur absolue de $1 ');
        result = result.replace(/\\lvert\s*([^|\\]+)\s*\\rvert/g, ' valeur absolue de $1 ');
        // Module (vecteurs)
        result = result.replace(/\\left\|\\vec\{([^}]+)\}\\right\|/g, ' norme du vecteur $1 ');

        // === IDENTITÉS REMARQUABLES ET PUISSANCES ===
        // (a+b)^2 -> a plus b le tout au carré
        result = result.replace(/\(([^)]+)\)\^2/g, ' $1 le tout au carré ');
        result = result.replace(/\(([^)]+)\)\^3/g, ' $1 le tout au cube ');
        // a^2 -> a au carré (déjà géré mais renforcé)
        result = result.replace(/([a-zA-Z0-9]+)\^2/g, ' $1 au carré ');
        result = result.replace(/([a-zA-Z0-9]+)\^3/g, ' $1 au cube ');

        // Cas général: 10^n, a^n, x^{n+1}
        result = result.replace(/([a-zA-Z0-9]+)\^([a-zA-Z0-9]+)/g, ' $1 puissance $2 ');
        result = result.replace(/([a-zA-Z0-9]+)\^\{([^}]+)\}/g, ' $1 puissance $2 ');
        result = result.replace(/\^([a-zA-Z0-9]+)/g, ' puissance $1 '); // Puissance orpheline

        // Indices: u_n -> u indice n
        result = result.replace(/([a-zA-Z])_([a-zA-Z0-9]+)/g, ' $1 indice $2 ');
        result = result.replace(/([a-zA-Z])_\{([^}]+)\}/g, ' $1 indice $2 ');

        // === LECTURE FONCTIONNELLE INTELLIGENTE ===
        // f(x) -> f de x
        result = result.replace(/\b([fghuv])\s*\(\s*([a-z0-9]+)\s*\)/gi, '$1 de $2');
        result = result.replace(/\\(sin|cos|tan|ln|log|exp)\s*\(\s*([^)]+)\s*\)/g, '$1 de $2');
        result = result.replace(/\\lim_\{([^}]+)\}/g, ' limite quand $1 ');

        // === SOMMES ET PRODUITS ===
        result = result.replace(/\\sum_\{([^}]+)\}\^\{([^}]+)\}/g, ' somme de $1 à $2 ');
        result = result.replace(/\\sum/g, ' somme ');

        // === INTERVALLES ===
        result = result.replace(/\[\s*([^;]+)\s*;\s*([^\]]+)\s*\]/g, ' intervalle fermé de $1 à $2 ');
        result = result.replace(/\]\s*([^;]+)\s*;\s*([^\[]+)\s*\[/g, ' intervalle ouvert de $1 à $2 ');
        result = result.replace(/\[\s*([^;]+)\s*;\s*([^\[]+)\s*\[/g, ' intervalle de $1 fermé à $2 ouvert ');
        result = result.replace(/\]\s*([^;]+)\s*;\s*([^\]]+)\s*\]/g, ' intervalle de $1 ouvert à $2 fermé ');

        // === INÉGALITÉS ===
        result = result
            .replace(/\\leq/g, ' inférieur ou égal à ')
            .replace(/\\geq/g, ' supérieur ou égal à ')
            .replace(/<=/g, ' inférieur ou égal à ')
            .replace(/>=/g, ' supérieur ou égal à ')
            .replace(/</g, ' inférieur à ')
            .replace(/>/g, ' supérieur à ')
            .replace(/\\neq/g, ' différent de ');

        // === LATEX AVANCÉ ET MATHS ===
        result = result
            .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 sur $2 ')
            .replace(/\\sqrt\[(\d+)\]\s*\{([^}]+)\}/g, ' racine $1-ième de $2 ')
            .replace(/\\sqrt\s*\{([^}]+)\}/g, ' racine carrée de $2 ')
            .replace(/\\vec\s*\{([^}]+)\}/g, ' vecteur $1 ')
            .replace(/\\overrightarrow\s*\{([^}]+)\}/g, ' vecteur $1 ')
            // Logique et Ensembles
            .replace(/\\in/g, ' appartient à ')
            .replace(/\\notin/g, ' n\'appartient pas à ')
            .replace(/\\cup/g, ' union ')
            .replace(/\\cap/g, ' intersection ')
            .replace(/\\subset/g, ' inclus dans ')
            .replace(/\\forall/g, ' pour tout ')
            .replace(/\\exists/g, ' il existe ')
            .replace(/\\infty/g, ' l\'infini ')
            // Opérateurs
            .replace(/\\times/g, ' fois ')
            .replace(/\\cdot/g, ' fois ')
            .replace(/\\div/g, ' divisé par ')
            .replace(/\\approx/g, ' environ égal à ')
            // Grecques
            .replace(/\\pi/g, ' pi ')
            .replace(/\\alpha/g, ' alpha ')
            .replace(/\\beta/g, ' bêta ')
            .replace(/\\Delta/g, ' Delta ')
            .replace(/\\theta/g, ' thêta ')
            .replace(/\\lambda/g, ' lambda ')
            // Nettoyage LaTeX résiduel
            .replace(/\\text\{([^}]+)\}/g, '$1')
            .replace(/\\[a-zA-Z]+/g, '')
            .replace(/\{|\}/g, '');

        // === LECTURE NATURELLE ===
        result = result.replace(/(\d+),(\d+)/g, '$1 virgule $2');
        result = result.replace(/(\d+)\.(\d+)/g, '$1 virgule $2');
        result = result.replace(/=/g, ' égale ');
        result = result.replace(/\+/g, ' plus ');
        // Attention au moins (-) qui peut être un tiret. On suppose math si entouré d'espaces ou chiffres
        result = result.replace(/(\d)\s*-\s*(\d)/g, '$1 moins $2');

        // Nettoyage final
        result = result
            .replace(/\n+/g, '. ')
            .replace(/\s+/g, ' ')
            .replace(/^[.,\s]+/, '') // Nettoyer début
            .trim();

        return result;
    };

    const smartTTS = (text) => {
        if (!text) return '';
        // 1. Nettoyage initial et Dictionnaire
        let t = text
            .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/gu, '')
            .replace(/→|⇒|⇔|↔/g, ' ')
            .replace(/```[\s\S]*?```/g, '. Code. ')
            .replace(/`([^`]+)`/g, '$1')
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/\*([^*]+)\*/g, '$1')
            .replace(/#{1,6}\s*/g, '')
            .replace(/\$/g, ' ');

        const replacements = {
            '\\in': ' appartient à ', '\\notin': " n'appartient pas à ",
            '\\cup': ' union ', '\\cap': ' inter ', '\\subset': ' inclus dans ',
            '\\forall': ' pour tout ', '\\exists': ' il existe ', '\\infty': " l'infini ",
            '\\neq': ' différent de ', '\\leq': ' inférieur ou égal à ', '\\geq': ' supérieur ou égal à ',
            '\\approx': ' environ ', '\\pm': ' plus ou moins ', '\\times': ' fois ', '\\cdot': ' fois ', '\\div': ' divisé par ',
            '\\pi': ' pi ', '\\alpha': ' alpha ', '\\beta': ' bêta ', '\\theta': ' thêta ',
            '\\lambda': ' lambda ', '\\Delta': ' Delta ', '\\gamma': ' gamma ', '\\sigma': ' sigma ',
            '\\Omega': ' oméga ', '\\omega': ' oméga ', '\\phi': ' phi ', '\\psi': ' psi ',
            '=': ' égale, ', '+': ' plus ', '<': ' inférieur à ', '>': ' supérieur à '
        };
        for (const [key, val] of Object.entries(replacements)) { t = t.split(key).join(val); }

        // 2. Traitement Itératif (Imbrication)
        let hasChanged = true;
        let loops = 0;
        while (hasChanged && loops < 5) {
            hasChanged = false;
            const original = t;
            t = t.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, ' $1 sur $2 ');
            t = t.replace(/\\sqrt\s*\[([^{}]+)\]\s*\{([^{}]+)\}/g, ' racine $1-ième de $2 ');
            t = t.replace(/\\sqrt\s*\{([^{}]+)\}/g, ' racine d fois e $1 ');
            t = t.replace(/\^\{([^{}]+)\}/g, ' puissance $1 ');
            t = t.replace(/_\{([^{}]+)\}/g, ' indice $1 ');
            t = t.replace(/\\vec\s*\{([^{}]+)\}/g, ' vecteur $1 ');
            t = t.replace(/\\overrightarrow\s*\{([^{}]+)\}/g, ' vecteur $1 ');
            t = t.replace(/\\left\|\s*([^{}]+)\s*\\right\|/g, ' valeur absolue de $1 ');
            t = t.replace(/\|\s*([^{}]+)\s*\|/g, ' valeur absolue de $1 ');
            // Matrices/Vecteurs colonnes (Maths 3e)
            t = t.replace(/\\begin\{pmatrix\}\s*([^\\]+)\s*\\\\\s*([^\\]+)\s*\\end\{pmatrix\}/g, ' de coordonnées $1 et $2 ');
            if (t !== original) hasChanged = true;
            loops++;
        }

        // 3. Correctifs Phonétiques Spécifiques (USER REQUEST)
        t = t
            // Unités attachées (6m -> 6 mètres) - Prioritaire sur les variables
            .replace(/(\d+)\s*m²\b/gi, '$1 mètres carrés ')
            .replace(/(\d+)\s*cm²\b/gi, '$1 centimètres carrés ')
            .replace(/(\d+)\s*km²\b/gi, '$1 kilomètres carrés ')
            .replace(/(\d+)\s*m\b/gi, '$1 mètres ')
            .replace(/(\d+)\s*cm\b/gi, '$1 centimètres ')
            .replace(/(\d+)\s*mm\b/gi, '$1 millimètres ')
            .replace(/(\d+)\s*km\b/gi, '$1 kilomètres ')
            .replace(/(\d+)\s*kg\b/gi, '$1 kilogrammes ')
            // Variables collées (bd -> b fois d)
            .replace(/\b(ab|bc|cd|de|ef|fg|gh|xy|yz|uv|vw|bd|ac|ad)\b/gi, (match) => match.split('').join(' fois '))
            .replace(/\bm\b/g, ' mètres ');

        // 4. Sémantique Globale
        t = t
            .replace(/(\d)\s*([a-zA-Z])/g, '$1 fois $2')
            .replace(/(\d)\s*\(/g, '$1 facteur de (')
            .replace(/\b([fghuv])\s*\(\s*([a-z0-9]+)\s*\)/gi, '$1 de $2')
            .replace(/\\?(sin|cos|tan|ln|log|exp)\s*\(\s*([^)]+)\s*\)/gi, '$1 de $2')
            .replace(/([a-zA-Z0-9]+)\^([a-zA-Z0-9]+)/g, '$1 puissance $2')
            .replace(/\[\s*([^;]+)\s*[;,]\s*([^\]]+)\s*\]/g, ' intervalle fermé de $1 à $2 ')
            .replace(/\]\s*([^;]+)\s*[;,]\s*([^\[]+)\s*\[/g, ' intervalle ouvert de $1 à $2 ')
            .replace(/\\mathbb\{R\}/g, " R ")
            .replace(/\\mathbb\{N\}/g, " N ")
            .replace(/\\sum/g, ' somme ')
            .replace(/\\lim/g, ' limite ')
            .replace(/\\int/g, ' intégrale ')
            .replace(/°C/g, ' degrés Celsius ')
            .replace(/(\d+)[.,](\d+)/g, '$1 virgule $2')
            .replace(/\\[a-zA-Z]+/g, '')
            .replace(/[{}]/g, '')
            .replace(/[\(\)]/g, ' ')
            .replace(/\n+/g, '. ')
            .replace(/\s+/g, ' ')
            .trim();
        return t;
    };

    // Démarrer la lecture (Séquentielle pour gestion des pauses naturelles)
    const startSpeaking = (text) => {
        return; // Lecture désactivée temporairement (demande utilisateur)
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();

        const cleanText = smartTTS(text);
        if (!cleanText) return;

        // Découpage en phrases
        const sentences = cleanText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleanText];

        setIsSpeaking(true);
        setIsPaused(false);

        let currentIndex = 0;

        const speakNext = () => {
            // Si la lecture est annulée ou finie
            if (currentIndex >= sentences.length) {
                setIsSpeaking(false);
                return;
            }

            const sentence = sentences[currentIndex].trim();
            if (!sentence) {
                currentIndex++;
                speakNext();
                return;
            }

            const utterance = new SpeechSynthesisUtterance(sentence);
            speechRef.current = utterance; // Mettre à jour la ref pour les contrôles pause/stop

            utterance.lang = 'fr-FR';
            utterance.rate = 1.0;
            utterance.pitch = 1;
            if (selectedVoice) utterance.voice = selectedVoice;

            utterance.onend = () => {
                currentIndex++;
                speakNext();
            };

            utterance.onerror = (e) => {
                console.error("Erreur TTS:", e);
                currentIndex++;
                speakNext();
            };

            window.speechSynthesis.speak(utterance);
        };

        speakNext();
    };

    const togglePause = () => {
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            setIsPaused(false);
        } else {
            window.speechSynthesis.pause();
            setIsPaused(true);
        }
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        setIsPaused(false);
    };

    const filteredCourses = courses.filter(course => {
        const matchLevel = course.level === activeLevel;
        const matchSubject = activeSubject === 'Tous' ||
            course.subject === activeSubject ||
            (activeSubject === 'Informatique' && (course.subject === 'Data & IA' || course.subject === 'Data Science'));
        return matchLevel && matchSubject;
    });

    const handleCourseSelect = (course) => {
        router.push(`/courses?course=${course.id}`);
    };

    const handleQuizSubmit = (chapterId, exerciseId, optionIndex) => {
        setQuizAnswers(prev => ({
            ...prev,
            [`${chapterId}-${exerciseId}`]: optionIndex
        }));

        const chapter = structuredCourses[selectedCourse.id].chapters.find(c => c.id === chapterId);
        // Support both 'exercises' and 'defis'
        const exercisesList = chapter.defis || chapter.exercises || [];
        const exercise = exercisesList.find(e => e.id === exerciseId);
        const isCorrect = exercise.correctAnswer === optionIndex;

        setQuizResults(prev => ({
            ...prev,
            [`${chapterId}-${exerciseId}`]: isCorrect
        }));
    };

    // Handle deep linking via search params
    useEffect(() => {
        const courseId = searchParams.get('course');
        const chapterId = searchParams.get('activeChapter');

        // Si un chapitre est spécifié, trouver le cours correspondant
        if (chapterId && !courseId) {
            // Chercher dans tous les cours structurés
            for (const [cid, courseData] of Object.entries(structuredCourses)) {
                const chapter = courseData.chapters?.find(ch => ch.id === chapterId);
                if (chapter) {
                    const course = courses.find(c => c.id === cid);
                    if (course) {
                        setSelectedCourse(course);
                        setActiveLevel(course.level);
                        setActiveSubject(course.subject);
                        setActiveChapter(chapter);
                        setQuizAnswers({});
                        setQuizResults({});
                    }
                    break;
                }
            }
        } else if (courseId) {
            const course = courses.find(c => c.id === courseId);
            if (course && course.id !== selectedCourse?.id) {
                // Determine layout based on course type
                if (structuredCourses[course.id]) {

                    setActiveChapter(structuredCourses[course.id].chapters[0]);
                    setQuizAnswers({});
                    setQuizResults({});
                } else {
                    setActiveChapter(null);
                }
                setSelectedCourse(course);
                setActiveLevel(course.level);
                setActiveSubject(course.subject);
            }
        } else if (!chapterId) {
            // No params - clear selection (Back/Home)
            if (selectedCourse) {
                setSelectedCourse(null);
            }
        }
    }, [searchParams]);

    // Handle hash-based navigation (e.g., /courses#ml-intro)
    useEffect(() => {
        const handleHashNavigation = () => {
            const hash = window.location.hash.replace('#', '');
            if (!hash) return;

            // Map hash to course ID
            const hashToCourse = {
                'ml-intro': 'ml-intro',
                'vis-data': 'vis-data',
                'mathematiques': null, // Filter by subject
                'math': null,
            };

            if (hash === 'mathematiques' || hash === 'math') {
                // Filter to show Math courses
                setActiveSubject('Mathématiques');
                setSelectedCourse(null);
                return;
            }

            const courseId = hashToCourse[hash] || hash;
            const course = courses.find(c => c.id === courseId);

            if (course) {
                setActiveLevel(course.level);
                setActiveSubject(course.subject);

                if (structuredCourses[course.id]) {
                    setActiveChapter(structuredCourses[course.id].chapters[0]);
                    setQuizAnswers({});
                    setQuizResults({});
                } else {
                    setActiveChapter(null);
                }
                setSelectedCourse(course);
            }
        };

        handleHashNavigation();
        window.addEventListener('hashchange', handleHashNavigation);
        return () => window.removeEventListener('hashchange', handleHashNavigation);
    }, [selectedCourse]);

    // ReactMarkdown avec rehype-katex gère maintenant le rendu LaTeX automatiquement


    return (
        <main className={`min-h-screen bg-[var(--bg)] text-[var(--ink)] font-sans selection:bg-[var(--sun-soft)] flex flex-col ${isMobile ? 'pb-20' : ''}`}>
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--lab)] rounded-full blur-[180px] opacity-5 animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[var(--lab)] rounded-full blur-[150px] opacity-5 animate-pulse" style={{ animationDuration: '12s', animationDelay: '3s' }} />
            </div>


            <div className="flex flex-1 pt-16 sm:pt-18">
                {/* Sidebar Premium - Levels (Hidden if structured course is open) */}
                {!selectedCourse && (
                    <div className="w-64 border-r border-[var(--line)] bg-[var(--surface)] hidden md:flex flex-col fixed h-[calc(100vh-4rem)] overflow-y-auto ">
                        <div className="p-5">
                            {/* Logo Section */}
                            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-[var(--line)]">
                                <div className="w-10 h-10 rounded-xl bg-[var(--lab-soft)] flex items-center justify-center border border-[var(--line)]">
                                    <GraduationCap size={20} className="text-[var(--lab)]" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-[var(--lab)] uppercase tracking-widest">Niveaux</div>
                                </div>
                            </div>

                            {/* Collège Section */}
                            <div className="mb-4">
                                <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-2 pl-3">📚 Collège</div>
                                <div className="space-y-1">
                                    {['6ème', '5ème', '4ème', '3ème'].map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setActiveLevel(level)}
                                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${activeLevel === level
                                                ? 'bg-[var(--lab-soft)] text-[var(--lab-strong)] border border-[var(--lab)]'
                                                : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)] border border-transparent'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${activeLevel === level ? 'bg-[var(--lab)]' : 'bg-[var(--line)] group-hover:bg-[var(--muted)]'}`} />
                                                {level}
                                            </span>
                                            {activeLevel === level && <ChevronRight size={14} className="text-[var(--lab)]" />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Lycée Section */}
                            <div className="mb-4">
                                <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-2 pl-3">🎓 Lycée</div>
                                <div className="space-y-1">
                                    {['Seconde', 'Première', 'Terminale'].map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setActiveLevel(level)}
                                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${activeLevel === level
                                                ? 'bg-[var(--lab-soft)] text-[var(--lab-strong)] border border-[var(--lab)]'
                                                : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)] border border-transparent'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${activeLevel === level ? 'bg-[var(--lab)]' : 'bg-[var(--line)] group-hover:bg-[var(--muted)]'}`} />
                                                {level}
                                            </span>
                                            {activeLevel === level && <ChevronRight size={14} className="text-[var(--lab)]" />}
                                        </button>
                                    ))}
                                </div>
                            </div>


                        </div>

                        {/* Quick Stats */}
                        <div className="mt-auto p-5 border-t border-[var(--line)]">
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-[var(--surface-2)] rounded-xl p-3 text-center">
                                    <div className="text-lg font-bold text-[var(--lab)]">{filteredCourses.length}</div>
                                    <div className="text-[10px] text-[var(--muted)] uppercase">Cours</div>
                                </div>
                                <div className="bg-[var(--surface-2)] rounded-xl p-3 text-center">
                                    <div className="text-lg font-bold text-[var(--lab)]">∞</div>
                                    <div className="text-[10px] text-[var(--muted)] uppercase">Chapitres</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <div className={`flex-1 min-w-0 ${!selectedCourse ? 'md:ml-64' : ''} p-2 sm:p-4 md:p-8 lg:p-12`}>

                    {!selectedCourse ? (
                        // COURSE LIST VIEW
                        <>
                            {/* Mobile Level Selector - Premium Style */}
                            <div className="md:hidden mb-4">
                                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[var(--surface)] shadow-[var(--shadow)] border border-[var(--line)]">
                                    <div className="w-10 h-10 rounded-xl bg-[var(--lab-soft)] flex items-center justify-center flex-shrink-0">
                                        <GraduationCap size={18} className="text-[var(--lab)]" />
                                    </div>
                                    <select
                                        value={activeLevel}
                                        onChange={(e) => setActiveLevel(e.target.value)}
                                        className="flex-1 !bg-transparent !border-none text-[var(--ink)] font-bold focus:outline-none text-base appearance-none cursor-pointer"
                                    >
                                        <optgroup label="📚 Collège">
                                            <option value="6ème">6ème</option>
                                            <option value="5ème">5ème</option>
                                            <option value="4ème">4ème</option>
                                            <option value="3ème">3ème</option>
                                        </optgroup>
                                        <optgroup label="🎓 Lycée">
                                            <option value="Seconde">Seconde</option>
                                            <option value="Première">Première</option>
                                            <option value="Terminale">Terminale</option>
                                        </optgroup>

                                    </select>
                                    <ChevronRight size={18} className="text-[var(--muted)] rotate-90" />
                                </div>
                            </div>

                            {/* Hero Section for Course List */}
                            <div className="mb-6 sm:mb-8 md:mb-12">
                                <div className="flex items-center justify-between flex-wrap gap-3">
                                    <div>
                                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black flex items-center gap-2 sm:gap-3">
                                            <span>Cours de</span>
                                            <span className="text-[var(--lab)]">{activeLevel}</span>
                                        </h1>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] border border-[var(--line)] text-xs font-bold text-[var(--muted)]">
                                            {filteredCourses.length} cours
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Subject Filter Pills */}
                            <div className="flex gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0 scrollbar-hide">
                                {getAvailableSubjects(activeLevel).map(subject => (
                                    <button
                                        key={subject}
                                        onClick={() => setActiveSubject(subject)}
                                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 active:scale-95 ${activeSubject === subject
                                            ? 'bg-[var(--lab)] text-[var(--on-lab)] shadow-sm'
                                            : 'bg-[var(--surface-2)] text-[var(--muted)] hover:bg-[var(--lab-soft)] hover:text-[var(--ink)] border border-[var(--line)]'
                                            }`}
                                    >
                                        {subject}
                                    </button>
                                ))}
                            </div>


                            {filteredCourses.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                                    {filteredCourses.map((course, idx) => (
                                        <div
                                            key={course.id}
                                            className="group relative rounded-2xl sm:rounded-3xl bg-[var(--surface)] shadow-[var(--shadow)] border border-[var(--line)] p-4 sm:p-5 hover:border-[var(--lab)] transition-all duration-500 active:scale-[0.98] hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[var(--shadow)] overflow-hidden cursor-pointer"
                                            onClick={() => handleCourseSelect(course)}
                                            style={{ animationDelay: `${idx * 50}ms` }}
                                        >
                                            {/* Shimmer Sweep Effect */}
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                                                <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:left-full transition-all duration-1000" />
                                            </div>

                                            {/* Gradient Glow */}
                                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--lab)] rounded-full blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />

                                            <div className="relative z-10">
                                                {/* Top Bar: Icon + Title + Subject */}
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl bg-[var(--surface-2)] border border-[var(--line)] group-hover:scale-110 group-hover:border-[var(--lab)] transition-all duration-300 shadow-inner flex-shrink-0">
                                                        {course.icon}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-sm sm:text-base font-bold text-[var(--ink)] group-hover:text-[var(--lab)] transition-colors line-clamp-2">
                                                            {course.title}
                                                        </h3>
                                                        <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] uppercase tracking-wider">
                                                            {course.subject}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Bottom: Type + Action */}
                                                <div className="flex items-center justify-between pt-2 border-t border-[var(--line)]">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--lab)]" />
                                                        <span className="text-[10px] sm:text-xs text-[var(--muted)] font-medium">{structuredCourses[course.id] ? 'Interactif' : 'PDF'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-[var(--lab)] font-bold text-xs sm:text-sm group-hover:gap-2 transition-all">
                                                        <span>{structuredCourses[course.id] ? 'Commencer' : 'Voir'}</span>
                                                        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-[var(--surface)] rounded-3xl border border-[var(--line)] border-dashed">
                                    <div className="w-16 h-16 mx-auto rounded-full bg-[var(--surface-2)] flex items-center justify-center mb-4 text-[var(--muted)]">
                                        <BookOpen size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[var(--muted)] mb-2">Aucun cours disponible</h3>
                                    <p className="text-[var(--muted)]">
                                        Les ressources pour {activeSubject} en {activeLevel} seront bientôt ajoutées.
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        // STRUCTURED COURSE VIEW OR PDF VIEWER
                        <div className="lg:h-[calc(100vh-8rem)] flex flex-col">
                            {/* Header dynamique */}
                            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                                <button
                                    onClick={() => router.push('/courses')}
                                    aria-label="Retour à la liste des cours"
                                    className="p-2 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--lab-soft)] text-[var(--ink)] transition-colors shrink-0"
                                >
                                    <ArrowLeft size={20} />
                                </button>
                                <div className="flex-1">
                                    <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                                        {selectedCourse.icon && <span className="text-2xl">{selectedCourse.icon}</span>}
                                        {selectedCourse.title}
                                    </h2>
                                    {selectedCourse.isProject && (
                                        <div className="flex flex-wrap items-center gap-2 mt-2">
                                            <span className="px-2 py-1 rounded-full bg-gradient-to-r bg-[var(--pc-soft)] text-[var(--pc)] text-xs font-bold border border-[var(--line)]">
                                                📊 Data Science Appliquée
                                            </span>
                                            <span className="px-2 py-1 rounded-full bg-[var(--surface-2)] text-[var(--muted)] text-xs">
                                                Projet #{selectedCourse.projectNumber}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {structuredCourses[selectedCourse.id] ? (
                                // STRUCTURED VIEW (Chapters + Exercises)
                                <div className="flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 lg:overflow-hidden lg:min-h-0">
                                    {/* Chapters Sidebar - Hidden on mobile, shown on large screens */}
                                    <div className="hidden lg:flex lg:flex-col w-80 bg-[var(--surface)] rounded-2xl border border-[var(--line)] overflow-hidden max-h-[calc(100vh-12rem)]">
                                        <div className="p-4 border-b border-[var(--line)] bg-[var(--surface-2)] flex-shrink-0">
                                            <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--muted)]">Chapitres</h3>
                                        </div>
                                        <div className="flex-1 overflow-y-auto p-2 space-y-1 ">
                                            {structuredCourses[selectedCourse.id].chapters.map((chapter, index, arr) => {
                                                const prevChapter = arr[index - 1];
                                                const showDivider = !prevChapter || prevChapter.part !== chapter.part;

                                                return (
                                                    <div key={chapter.id}>
                                                        {showDivider && chapter.part && (
                                                            <div className="px-3 py-2 mt-4 mb-2 text-xs font-bold text-[var(--lab-strong)] uppercase tracking-widest bg-[var(--lab-soft)] rounded border border-[var(--line)] sticky top-0 z-10 mx-1">
                                                                {chapter.part}
                                                            </div>
                                                        )}
                                                        <button
                                                            onClick={() => {
                                                                setActiveChapter(chapter);
                                                                setShowExercises(false);
                                                            }}
                                                            className={`w-full text-left p-3 rounded-lg text-sm transition-all border ${activeChapter?.id === chapter.id
                                                                ? 'bg-[var(--lab-soft)] text-[var(--lab-strong)] font-bold border-[var(--lab)]'
                                                                : 'text-[var(--muted)] border-transparent hover:bg-[var(--surface-2)] hover:text-[var(--ink)] hover:border-[var(--line)]'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${activeChapter?.id === chapter.id ? 'bg-[var(--surface)]' : 'bg-[var(--surface-2)]'}`}>
                                                                    {index + 1}
                                                                </span>
                                                                {chapter.title.replace(/^\d+\.\s*/, '')}
                                                            </div>
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Content Area */}
                                    <div ref={contentCardRef} className="flex-1 min-w-0 bg-[var(--surface)] rounded-2xl border border-[var(--line)] flex flex-col overflow-clip lg:overflow-hidden relative">
                                        {/* Choix du chapitre sur téléphone et tablette (la liste latérale n'apparaît que sur grand écran) */}
                                        <div className="lg:hidden p-3 sm:p-4 border-b border-[var(--line)] bg-[var(--surface-2)]">
                                            <label htmlFor="choix-chapitre" className="block text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2">
                                                Chapitre {structuredCourses[selectedCourse.id].chapters.findIndex(c => c.id === activeChapter?.id) + 1} sur {structuredCourses[selectedCourse.id].chapters.length}
                                            </label>
                                            <select
                                                id="choix-chapitre"
                                                value={activeChapter?.id || ''}
                                                onChange={(e) => goToChapter(structuredCourses[selectedCourse.id].chapters.find(c => c.id === e.target.value))}
                                                className="w-full px-3 py-3 rounded-lg !bg-[var(--surface)] !border !border-[var(--line)] text-[var(--ink)] text-base font-semibold focus:!border-[var(--lab)] focus:outline-none"
                                            >
                                                {structuredCourses[selectedCourse.id].chapters.map((chapter, index) => (
                                                    <option key={chapter.id} value={chapter.id}>
                                                        {index + 1}. {chapter.title.replace(/^\d+\.\s*/, '')}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* En-tête de section unique (Leçon + Exercices intégrés) */}
                                        {!selectedCourse.isProject && activeChapter && (
                                            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[var(--line)] bg-[var(--surface-2)]">
                                                <span className="text-xs font-bold uppercase tracking-wider text-[var(--lab)]">
                                                    {activeChapter.part || (selectedCourse.id.includes('entrainement') ? '✏️ Exercices' : '📖 Leçon')}
                                                </span>
                                                {(activeChapter.defis?.length > 0 || activeChapter.exercises?.length > 0) && !selectedCourse.id.includes('entrainement') && (
                                                    <a
                                                        href="#chapter-exercises"
                                                        className="text-xs font-bold text-[var(--muted)] hover:text-[var(--lab)] transition-colors"
                                                    >
                                                        Exercices ({(activeChapter.defis || activeChapter.exercises).length}) ↓
                                                    </a>
                                                )}
                                            </div>
                                        )}

                                        {/* Scrollable Content - Always show Lesson */}
                                        <div ref={contentScrollRef} className="flex-1 lg:overflow-y-auto p-4 sm:p-6 lg:p-8">
                                            <div className="max-w-4xl mx-auto">

                                                <h2 className="text-2xl md:text-4xl font-black mb-4 text-[var(--ink)] leading-tight">
                                                    {activeChapter?.title}
                                                </h2>

                                                {/* Bouton Écouter */}
                                                {activeChapter?.content && (
                                                    <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-[var(--lab-soft)] border border-[var(--line)]">
                                                        <span className="text-xl">🎧</span>
                                                        <div className="flex-1">
                                                            <div className="text-sm font-medium text-[var(--ink)]">Écouter ce chapitre</div>
                                                            <div className="text-xs text-[var(--muted)]">Voix française naturelle</div>
                                                        </div>
                                                        {isSpeaking ? (
                                                            <div className="flex items-center gap-2">
                                                                <button
                                                                    onClick={togglePause}
                                                                    className={`p-2 rounded-lg transition-all ${isPaused ? 'bg-[var(--sun-soft)] text-[var(--sun-ink)]' : 'bg-[var(--pc-soft)] text-[var(--pc)]'}`}
                                                                >
                                                                    {isPaused ? '▶️' : '⏸️'}
                                                                </button>
                                                                <button
                                                                    onClick={stopSpeaking}
                                                                    className="p-2 rounded-lg bg-[var(--bad-soft)] text-[var(--bad)]"
                                                                >
                                                                    ⏹️
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <button
                                                                onClick={() => startSpeaking(activeChapter.content)}
                                                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--lab)] text-[var(--on-lab)] font-bold hover:bg-[var(--lab-strong)] transition-all"
                                                            >
                                                                ▶️ Écouter
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                                {activeChapter?.story && (
                                                    <div className="mb-8 md:mb-10 p-4 md:p-6 rounded-2xl bg-[var(--prog-soft)] border border-[var(--line)] relative overflow-hidden group transition-all">
                                                        <div className="absolute top-0 right-0 p-6 text-8xl opacity-5 group-hover:opacity-10 transition-opacity select-none">📖</div>
                                                        <h3 className="text-lg font-bold text-[var(--prog)] mb-3 flex items-center gap-2">
                                                            <span className="text-xl">✨</span> La Petite Histoire
                                                        </h3>
                                                        <p className="text-[var(--muted)] italic leading-relaxed text-base md:text-lg font-serif">
                                                            &quot;{activeChapter.story}&quot;
                                                        </p>
                                                    </div>
                                                )}

                                                {/* Main Content */}
                                                <div className="lecon">

                                                    {/* Module Info Banner for Data Science Projects */}
                                                    {selectedCourse.isProject && activeChapter?.part && (
                                                        <div className="not-prose mb-8 p-4 rounded-xl bg-[var(--pc-soft)] border border-[var(--line)]">
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-3xl">📚</span>
                                                                <div>
                                                                    <div className="text-[var(--lab-strong)] font-bold text-sm uppercase tracking-wider">{activeChapter.part}</div>
                                                                    <div className="text-[var(--muted)] text-sm">Objectif : Maîtriser les concepts clés de ce module</div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <ReactMarkdown
                                                        remarkPlugins={[remarkMath]}
                                                        rehypePlugins={[rehypeRaw, rehypeKatex]}
                                                        components={{
                                                            pre: ({ children }) => (
                                                                <div className="not-prose my-6 rounded-xl overflow-hidden border border-[var(--line)] shadow-sm">
                                                                    <div className="flex items-center gap-2 px-4 py-2 bg-[var(--device)] border-b border-[var(--line)]">
                                                                        <div className="flex gap-1.5">
                                                                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                                                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                                                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                                                        </div>
                                                                        <span className="text-[var(--screen-ink)] text-xs font-mono ml-2">Python</span>
                                                                        <span className="ml-auto text-[var(--metal)] text-xs">💡 Code exécutable</span>
                                                                    </div>
                                                                    <pre className="!bg-[#0d1117] !m-0 !rounded-none !border-0 p-4 overflow-x-auto text-sm">
                                                                        {children}
                                                                    </pre>
                                                                </div>
                                                            ),
                                                            code: ({ className, children, ...props }) => {
                                                                const isInline = !className;
                                                                if (isInline) {
                                                                    return <code className="text-[var(--lab-strong)] bg-[var(--lab-soft)] px-1.5 py-0.5 rounded font-mono text-sm" {...props}>{children}</code>;
                                                                }
                                                                return <code className="font-mono text-sm text-gray-200" {...props}>{children}</code>;
                                                            }
                                                        }}
                                                    >
                                                        {stripIndentation(activeChapter?.content || '')}
                                                    </ReactMarkdown>
                                                </div>

                                                {/* Key Points / Summary */}
                                                {activeChapter?.summary && (
                                                    <div className="mt-12 p-6 rounded-2xl bg-[var(--ok-soft)] border border-[var(--line)]">
                                                        <h3 className="text-lg font-bold text-[var(--ok)] mb-4 flex items-center gap-2">
                                                            <span className="text-xl">💡</span> Ce qu&apos;il faut retenir
                                                        </h3>
                                                        <ul className="space-y-3">
                                                            {activeChapter.summary.map((point, idx) => (
                                                                <li key={idx} className="flex items-start gap-3 text-[var(--muted)] text-base">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--ok)] mt-2.5 shrink-0"></div>
                                                                    <div className="flex-1">
                                                                        <ReactMarkdown
                                                                            remarkPlugins={[remarkMath]}
                                                                            rehypePlugins={[rehypeRaw, rehypeKatex]}
                                                                        >
                                                                            {point}
                                                                        </ReactMarkdown>
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                {/* Analogie Pédagogique */}
                                                {activeChapter?.analogy && (
                                                    <div className="mt-12 p-6 rounded-2xl bg-[var(--sun-soft)] border border-[var(--line)] relative overflow-hidden group transition-all">
                                                        <div className="absolute top-0 right-0 p-6 text-8xl opacity-5 group-hover:opacity-10 transition-opacity select-none">🌍</div>
                                                        <h3 className="text-lg font-bold text-[var(--sun-ink)] mb-4 flex items-center gap-2">
                                                            <span className="text-2xl">{activeChapter.analogy.title.split(' ')[0]}</span>
                                                            {activeChapter.analogy.title.replace(/^[^\s]+\s/, '')}
                                                        </h3>
                                                        <div className="lecon lecon-compacte">
                                                            <ReactMarkdown
                                                                remarkPlugins={[remarkMath]}
                                                                rehypePlugins={[rehypeRaw, rehypeKatex]}
                                                            >
                                                                {activeChapter.analogy.content}
                                                            </ReactMarkdown>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Lien vers la Simulation */}
                                                {activeChapter?.simulation && (
                                                    <div className="mt-12 p-4 sm:p-6 rounded-2xl bg-[var(--lab-soft)] border border-[var(--lab)] relative overflow-hidden group hover:scale-[1.01] transition-all cursor-pointer">
                                                        <Link href={`/simulations/${activeChapter.simulation.id}?returnTo=courses&chapter=${activeChapter.id}`}>
                                                            <div className="flex items-center gap-3 sm:gap-6">
                                                                <div className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-[var(--surface)] flex items-center justify-center text-3xl sm:text-5xl border border-[var(--line)] group-hover:scale-110 transition-transform shadow-sm">
                                                                    🎮
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="text-xs font-bold text-[var(--lab-strong)] uppercase tracking-wider mb-1">
                                                                        🚀 Simulation Interactive
                                                                    </div>
                                                                    <h4 className="text-lg sm:text-xl font-bold text-[var(--ink)] mb-1 group-hover:text-[var(--lab)] transition-colors break-words">
                                                                        {activeChapter.simulation.title}
                                                                    </h4>
                                                                    <p className="text-sm text-[var(--muted)]">
                                                                        Expérimente ce concept en 3D pour mieux le comprendre !
                                                                    </p>
                                                                </div>
                                                                <div className="text-2xl sm:text-3xl shrink-0 group-hover:translate-x-2 transition-transform">
                                                                    →
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                )}

                                                {/* Image Interactive du Chapitre */}
                                                {activeChapter?.image && (
                                                    <div className="mt-12 group">
                                                        <div className="text-xs font-bold text-[var(--prog)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                                            <span className="text-lg">🖼️</span> Illustration Interactive
                                                        </div>
                                                        <div
                                                            className="relative rounded-2xl overflow-hidden border border-[var(--line)] shadow-[var(--shadow)] cursor-zoom-in transition-all duration-500 hover:border-[var(--lab)]"
                                                            onClick={(e) => {
                                                                const img = e.currentTarget.querySelector('img');
                                                                if (img) {
                                                                    // Toggle fullscreen lightbox
                                                                    if (!document.getElementById('lightbox-overlay')) {
                                                                        const overlay = document.createElement('div');
                                                                        overlay.id = 'lightbox-overlay';
                                                                        overlay.className = 'fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in';
                                                                        overlay.onclick = () => overlay.remove();
                                                                        const imgClone = img.cloneNode();
                                                                        imgClone.className = 'max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl animate-scale-in';
                                                                        overlay.appendChild(imgClone);
                                                                        // Close button
                                                                        const closeBtn = document.createElement('button');
                                                                        closeBtn.className = 'absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-2xl transition-all';
                                                                        closeBtn.innerHTML = '✕';
                                                                        closeBtn.onclick = () => overlay.remove();
                                                                        overlay.appendChild(closeBtn);
                                                                        // Caption
                                                                        const caption = document.createElement('div');
                                                                        caption.className = 'absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full bg-black/80 backdrop-blur-xl text-white font-medium border border-white/20';
                                                                        caption.textContent = img.alt;
                                                                        overlay.appendChild(caption);
                                                                        document.body.appendChild(overlay);
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            {/* Gradient overlay */}
                                                            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-cyan-900/30 opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none z-10"></div>

                                                            {/* Image */}
                                                            <img
                                                                src={activeChapter.image}
                                                                alt={activeChapter.title}
                                                                className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                                                            />

                                                            {/* Hover overlay */}
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                                                                <div className="px-6 py-3 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white font-bold flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform">
                                                                    <span className="text-xl">🔍</span> Cliquez pour agrandir
                                                                </div>
                                                            </div>

                                                            {/* Bottom info bar */}
                                                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent z-10">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="px-3 py-1 rounded-full bg-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/30">
                                                                        {activeChapter.part?.split(':')[0] || 'Illustration'}
                                                                    </span>
                                                                    <span className="text-gray-400 text-sm flex items-center gap-1">
                                                                        <span>📷</span> Schéma explicatif
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                                {/* Afficher les exercices d'application dès que le chapitre en contient */}
                                                {(activeChapter?.defis?.length > 0 || activeChapter?.exercises?.length > 0) && (
                                                    <div id="chapter-exercises" className="mt-16 pt-10 border-t border-[var(--line)] space-y-8">
                                                        <h2 className="text-2xl font-bold mb-6">
                                                            {selectedCourse.id.includes('entrainement') ? 'Questions' : "Exercices d'application"}
                                                        </h2>
                                                        {(activeChapter?.defis || activeChapter?.exercises || []).map((ex, idx) => (
                                                            <div key={ex.id} className="bg-[var(--surface)] rounded-xl p-4 md:p-6 border border-[var(--line)]">
                                                                <div className="flex items-start gap-4 mb-4">
                                                                    <span className="w-8 h-8 rounded-full bg-[var(--lab)] text-[var(--on-lab)] flex items-center justify-center font-bold text-sm shrink-0">
                                                                        {idx + 1}
                                                                    </span>
                                                                    <div className="text-lg font-medium pt-1">
                                                                        <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeRaw, rehypeKatex]}>
                                                                            {ex.question}
                                                                        </ReactMarkdown>
                                                                    </div>
                                                                </div>

                                                                <div className="space-y-3 pl-0 md:pl-12">
                                                                    {ex.options.map((option, optIdx) => {
                                                                        const isSelected = quizAnswers[`${activeChapter.id}-${ex.id}`] === optIdx;
                                                                        const isCorrect = quizResults[`${activeChapter.id}-${ex.id}`];

                                                                        let btnClass = "w-full text-left p-4 rounded-lg border transition-all ";
                                                                        if (isSelected) {
                                                                            if (isCorrect) btnClass += "bg-[var(--ok-soft)] border-[var(--ok)] text-[var(--ok)]";
                                                                            else btnClass += "bg-[var(--bad-soft)] border-[var(--bad)] text-[var(--bad)]";
                                                                        } else {
                                                                            btnClass += "bg-[var(--surface)] border-[var(--line)] hover:bg-[var(--lab-soft)]";
                                                                        }

                                                                        return (
                                                                            <button
                                                                                key={optIdx}
                                                                                onClick={() => handleQuizSubmit(activeChapter.id, ex.id, optIdx)}
                                                                                disabled={quizAnswers[`${activeChapter.id}-${ex.id}`] !== undefined}
                                                                                className={btnClass}
                                                                            >
                                                                                <div className="flex items-center justify-between">
                                                                                    <div>
                                                                                        <ReactMarkdown
                                                                                            remarkPlugins={[remarkMath]}
                                                                                            rehypePlugins={[rehypeRaw, rehypeKatex]}
                                                                                            components={{ p: ({ node, ...props }) => <span {...props} /> }}
                                                                                        >
                                                                                            {option}
                                                                                        </ReactMarkdown>
                                                                                    </div>
                                                                                    {isSelected && (
                                                                                        isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />
                                                                                    )}
                                                                                </div>
                                                                            </button>
                                                                        );
                                                                    })}
                                                                </div>

                                                                {quizAnswers[`${activeChapter.id}-${ex.id}`] !== undefined && (
                                                                    <div className={`mt-4 ml-0 md:ml-12 p-4 rounded-lg text-sm ${quizResults[`${activeChapter.id}-${ex.id}`] ? 'bg-[var(--ok-soft)] text-[var(--ok)]' : 'bg-[var(--bad-soft)] text-[var(--bad)]'}`}>
                                                                        <strong>Explication :</strong>
                                                                        <span className="inline-block ml-1">
                                                                            <ReactMarkdown
                                                                                remarkPlugins={[remarkMath]}
                                                                                rehypePlugins={[rehypeRaw, rehypeKatex]}
                                                                                components={{ p: ({ node, ...props }) => <span {...props} /> }}
                                                                            >
                                                                                {ex.explanation}
                                                                            </ReactMarkdown>
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Chapitre précédent / suivant */}
                                                {(() => {
                                                    const chapters = structuredCourses[selectedCourse.id].chapters;
                                                    const i = chapters.findIndex(c => c.id === activeChapter?.id);
                                                    const prev = i > 0 ? chapters[i - 1] : null;
                                                    const next = i >= 0 && i < chapters.length - 1 ? chapters[i + 1] : null;
                                                    if (!prev && !next) return null;
                                                    return (
                                                        <nav aria-label="Changer de chapitre" className="mt-12 pt-6 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                            {prev ? (
                                                                <button onClick={() => goToChapter(prev)} className="text-left p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--lab)] hover:bg-[var(--lab-soft)] transition-colors">
                                                                    <span className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)]">← Chapitre précédent</span>
                                                                    <span className="block mt-1 font-bold text-[var(--ink)]">{prev.title}</span>
                                                                </button>
                                                            ) : <span className="hidden sm:block" />}
                                                            {next && (
                                                                <button onClick={() => goToChapter(next)} className="text-left sm:text-right p-4 rounded-xl border border-[var(--lab)] bg-[var(--lab-soft)] hover:bg-[var(--surface)] transition-colors">
                                                                    <span className="block text-xs font-bold uppercase tracking-wider text-[var(--lab-strong)]">Chapitre suivant →</span>
                                                                    <span className="block mt-1 font-bold text-[var(--ink)]">{next.title}</span>
                                                                </button>
                                                            )}
                                                        </nav>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                    </div>
                                </div>) : (
                                // FALLBACK PDF VIEWER
                                <div className="flex-1 bg-[var(--surface)] rounded-2xl border border-[var(--line)] overflow-hidden">
                                    <iframe
                                        src={selectedCourse.file}
                                        className="w-full h-full"
                                        title={selectedCourse.title}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Floating Audio Player */}
            {isSpeaking && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
                    <div className="flex items-center gap-4 px-5 py-3 rounded-full bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow)]">
                        <div className="w-2 h-2 rounded-full bg-[var(--lab)] animate-pulse"></div>
                        <span className="text-sm text-[var(--muted)]">Lecture en cours</span>
                        <button onClick={togglePause} className={`p-2 rounded-full ${isPaused ? 'bg-[var(--sun-soft)] text-[var(--sun-ink)]' : 'bg-[var(--pc-soft)] text-[var(--pc)]'}`}>
                            {isPaused ? '▶️' : '⏸️'}
                        </button>
                        <button onClick={stopSpeaking} className="p-2 rounded-full bg-[var(--bad-soft)] text-[var(--bad)]">
                            ⏹️
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}

export default function CoursesPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[var(--bg)] flex items-center justify-center text-[var(--lab)]">Chargement...</div>}>
            <CoursesContent />
        </Suspense>
    );
}



