import { QuizQuestion } from '@/types';

export const questions: QuizQuestion[] = [
  // ── SINGLETON ─────────────────────────────────────────────────────────────
  {
    id: 'q-singleton-1',
    patternId: 'singleton',
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'Quin problema principal resol el patró Singleton?',
    options: [
      { id: 'a', text: 'Crear moltes instàncies d\'una classe eficientment' },
      { id: 'b', text: 'Garantir que una classe tingui una única instància global' },
      { id: 'c', text: 'Permetre la còpia d\'objectes existents' },
      { id: 'd', text: 'Separar la creació d\'objectes de la seva lògica' },
    ],
    correctOptionId: 'b',
    explanation: 'El Singleton assegura que una classe tingui exactament una instància i proporciona un punt d\'accés global a ella. És útil per a recursos compartits com connexions a BD o loggers.',
  },
  {
    id: 'q-singleton-2',
    patternId: 'singleton',
    type: 'true-false',
    difficulty: 'medium',
    question: 'El patró Singleton és sempre la millor solució per gestionar l\'estat global d\'una aplicació.',
    options: [
      { id: 'true', text: 'Veritat' },
      { id: 'false', text: 'Fals' },
    ],
    correctOptionId: 'false',
    explanation: 'Fals. El Singleton pot dificultar els tests unitaris i amagar dependències. En molts casos, la injecció de dependències és una alternativa millor per gestionar l\'estat global.',
  },
  // ── FACTORY METHOD ────────────────────────────────────────────────────────
  {
    id: 'q-factory-1',
    patternId: 'factory-method',
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'Quina és la característica principal del Factory Method?',
    options: [
      { id: 'a', text: 'Crear una única instància de cada classe' },
      { id: 'b', text: 'Delegar la creació d\'objectes a les subclasses' },
      { id: 'c', text: 'Copiar objectes existents per crear-ne de nous' },
      { id: 'd', text: 'Combinar múltiples objectes en un' },
    ],
    correctOptionId: 'b',
    explanation: 'El Factory Method defineix una interfície per crear un objecte, però deixa que les subclasses decideixin quina classe instanciar. D\'aquesta manera, la classe base no coneix el tipus concret que es crearà.',
  },
  // ── OBSERVER ──────────────────────────────────────────────────────────────
  {
    id: 'q-observer-1',
    patternId: 'observer',
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'En el patró Observer, com es diuen els objectes que reben notificacions?',
    options: [
      { id: 'a', text: 'Publishers' },
      { id: 'b', text: 'Subjects' },
      { id: 'c', text: 'Observers / Subscribers' },
      { id: 'd', text: 'Decorators' },
    ],
    correctOptionId: 'c',
    explanation: 'En l\'Observer, els objectes que es subscriuen per rebre notificacions s\'anomenen Observers o Subscribers. L\'objecte que emet els canvis s\'anomena Subject o Publisher.',
  },
  {
    id: 'q-observer-2',
    patternId: 'observer',
    type: 'true-false',
    difficulty: 'medium',
    question: 'El patró Observer garanteix que els observadors siguin notificats en un ordre específic i determinat.',
    options: [
      { id: 'true', text: 'Veritat' },
      { id: 'false', text: 'Fals' },
    ],
    correctOptionId: 'false',
    explanation: 'Fals. Una de les limitacions de l\'Observer és que l\'ordre de notificació als subscribers generalment no és determinista ni garantit per la implementació base del patró.',
  },
  // ── STRATEGY ──────────────────────────────────────────────────────────────
  {
    id: 'q-strategy-1',
    patternId: 'strategy',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Quina diferència clau hi ha entre el patró Strategy i l\'ús de simples condicionals (if/else)?',
    options: [
      { id: 'a', text: 'Strategy és sempre més ràpid en execució' },
      { id: 'b', text: 'Strategy encapsula cada algorisme en una classe separada, facilitant l\'extensió sense modificar codi existent' },
      { id: 'c', text: 'Strategy no permet canviar el comportament en temps d\'execució' },
      { id: 'd', text: 'No hi ha diferència rellevant' },
    ],
    correctOptionId: 'b',
    explanation: 'Strategy encapsula cada variant d\'algorisme en la seva pròpia classe, seguint el principi Obert/Tancat. Afegir un nou algorisme no requereix modificar el codi existent, mentre que amb if/else cal modificar la classe original.',
  },
  // ── DECORATOR ─────────────────────────────────────────────────────────────
  {
    id: 'q-decorator-1',
    patternId: 'decorator',
    type: 'multiple-choice',
    difficulty: 'medium',
    question: 'Quin avantatge principal té el Decorator sobre l\'herència per estendre funcionalitat?',
    options: [
      { id: 'a', text: 'El Decorator és sempre més eficient en memòria' },
      { id: 'b', text: 'Permet combinar comportaments en temps d\'execució sense crear subclasses per cada combinació' },
      { id: 'c', text: 'El Decorator elimina la necessitat d\'interfícies' },
      { id: 'd', text: 'L\'herència no pot estendre funcionalitat' },
    ],
    correctOptionId: 'b',
    explanation: 'Amb herència, cada combinació de funcionalitats requereix una subclasse nova, el que porta a una explosió de classes. El Decorator permet combinar comportaments dinàmicament en temps d\'execució encadenant embolcalls.',
  },
  // ── COMMAND ───────────────────────────────────────────────────────────────
  {
    id: 'q-command-1',
    patternId: 'command',
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'Quina funcionalitat és característica dels sistemes que implementen el patró Command?',
    options: [
      { id: 'a', text: 'Singleton automàtic de totes les operacions' },
      { id: 'b', text: 'Undo/Redo i historial d\'operacions' },
      { id: 'c', text: 'Notificació automàtica d\'observadors' },
      { id: 'd', text: 'Creació dinàmica de subclasses' },
    ],
    correctOptionId: 'b',
    explanation: 'El Command encapsula les operacions com a objectes, cosa que permet guardar-les en un historial, executar-les diferidament i, sobretot, implementar Undo/Redo de manera natural.',
  },
  // ── ADAPTER ───────────────────────────────────────────────────────────────
  {
    id: 'q-adapter-1',
    patternId: 'adapter',
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'En quin escenari és més adequat aplicar el patró Adapter?',
    options: [
      { id: 'a', text: 'Quan volem garantir una única instància d\'una classe' },
      { id: 'b', text: 'Quan necessitem integrar una llibreria externa amb una interfície incompatible' },
      { id: 'c', text: 'Quan volem afegir comportament a un objecte dinàmicament' },
      { id: 'd', text: 'Quan necessitem crear families d\'objectes relacionats' },
    ],
    correctOptionId: 'b',
    explanation: 'L\'Adapter és el patró ideal quan cal fer treballar junts dos components amb interfícies incompatibles, com quan integrem una llibreria de tercers o un sistema llegat que no podem modificar.',
  },
  // ── GENERIC / CROSS-PATTERN ────────────────────────────────────────────────
  {
    id: 'q-generic-1',
    patternId: null,
    type: 'multiple-choice',
    difficulty: 'easy',
    question: 'Quines són les tres categories principals dels patrons de disseny del Gang of Four (GoF)?',
    options: [
      { id: 'a', text: 'Funcionals, Orientats a objectes i Procedurals' },
      { id: 'b', text: 'Creacionals, Estructurals i de Comportament' },
      { id: 'c', text: 'Simples, Compostos i Complexos' },
      { id: 'd', text: 'Frontend, Backend i Base de dades' },
    ],
    correctOptionId: 'b',
    explanation: 'El llibre "Design Patterns" del Gang of Four classifica els 23 patrons en tres categories: Creacionals (com crear objectes), Estructurals (com composar objectes) i de Comportament (com comunicar-se els objectes).',
  },
  {
    id: 'q-generic-2',
    patternId: null,
    type: 'true-false',
    difficulty: 'easy',
    question: 'Els patrons de disseny defineixen solucions concretes de codi que cal copiar directament als projectes.',
    options: [
      { id: 'true', text: 'Veritat' },
      { id: 'false', text: 'Fals' },
    ],
    correctOptionId: 'false',
    explanation: 'Fals. Els patrons de disseny són plantilles o descripcions de solucions a problemes recurrents. No són codi concret que es copia, sinó conceptes abstractes que s\'adapten al context específic de cada projecte.',
  },
];

export const getQuestionsByPattern = (patternId: string) =>
  questions.filter(q => q.patternId === patternId);

export const getGenericQuestions = () =>
  questions.filter(q => q.patternId === null);

export const getQuestionsByPatterns = (patternIds: string[]) =>
  questions.filter(q => q.patternId === null || patternIds.includes(q.patternId ?? ''));
