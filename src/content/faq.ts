// VANLIGE SPØRSMÅL: vises på forsiden under "Før du kommer".
//
// Et spørsmål vises først når det har et svar. Skriv svaret mellom fnuttene
// ved "answer". Så lenge alle svarene er tomme, vises ikke avsnittet i det hele tatt.
// Legge til et spørsmål: kopier en blokk fra { til }, og endre teksten.
// Fjerne et spørsmål: slett hele blokken.

export type FaqItem = {
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  { question: 'Trenger jeg henvisning?', answer: '' },
  { question: 'Hva koster det, og hva er egenandelen?', answer: '' },
  { question: 'Hvordan fungerer frikort?', answer: '' },
  { question: 'Hvor kan jeg parkere?', answer: '' },
  { question: 'Er lokalene tilgjengelige med rullestol?', answer: '' },
  { question: 'Hva bør jeg ta med meg?', answer: '' },
  { question: 'Hva gjør jeg hvis jeg må avbestille?', answer: '' },
]
