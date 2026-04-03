# ⚔️ PatternQuest

> Aprèn els patrons de disseny del Gang of Four d'una manera lúdica i interactiva.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## 🎮 Funcionalitats

| Mòdul | Descripció |
|---|---|
| **Mode Quiz** | Bateries de preguntes per patró específic o mixtes, amb explicació posterior |
| **Detector de Patrons** | Descriu un cas d'ús en llenguatge natural → el sistema suggereix patrons |
| **Explorador** | Navega tots els patrons amb filtre per categoria |
| **Detall de patró** | Intenció, casos d'ús, avantatges, inconvenients i link a refactoring.guru |

## 🚀 Instal·lació

```bash
git clone https://github.com/<el-teu-usuari>/patternquest.git
cd patternquest
npm install
npm run dev
```

## 🏗️ Estructura del projecte

```
src/
├── components/
│   ├── quiz/          # Components del mode quiz
│   ├── patterns/      # Visualització de patrons
│   ├── detector/      # Detector de patrons per NLP
│   └── ui/            # Components reutilitzables (Button, Badge...)
├── data/
│   ├── patterns/      # Catàleg de patrons de disseny
│   └── questions/     # Preguntes per al quiz
├── hooks/
│   ├── useQuiz.ts     # Lògica del quiz
│   └── useDetector.ts # Lògica del detector de patrons
├── pages/             # Pàgines principals
└── types/             # TypeScript types
```

## 🗺️ Roadmap

- [ ] Afegir tots els 23 patrons del GoF
- [ ] Ampliar la bateria de preguntes
- [ ] Integrar LLM per al detector de patrons (millora NLP)
- [ ] Mode "Repte diari"
- [ ] Sistema de puntuació i progrés
- [ ] Exemples de codi per cada patró (TypeScript)
- [ ] Tests unitaris

## 📚 Recursos

- [Refactoring Guru – Design Patterns](https://refactoring.guru/design-patterns)
- [Design Patterns: Elements of Reusable Object-Oriented Software](https://www.amazon.com/Design-Patterns-Elements-Reusable-Object-Oriented/dp/0201633612) – Gang of Four

## 📝 Llicència

MIT
