export interface ShortReadingItem {
  id: string
  topicOrder: number
  topicName: string
  title: string
  readingText: string
  wordCount: number
  focusGrammar: string
  highlightedVocab: Array<{
    word: string
    meaningEs: string
  }>
  quickQuestion: {
    question: string
    options: string[]
    correctIndex: number
    explanationEs: string
  }
}

export const SEEDED_SHORT_READINGS: Record<number, ShortReadingItem> = {
  1: {
    id: 'sr-topic-1',
    topicOrder: 1,
    topicName: 'Present Simple & Daily Routines',
    title: 'The Morning Blueprint',
    readingText: 'Every morning at dawn, Sofia wakes up before her alarm rings. She prepares black coffee and sketches her daily schedule in a notebook. While sipping coffee, she draws inspiration from the silent street outside. She never skips breakfast because energy matters. At eight, she walks to her design studio. "A steady routine keeps my mind clear," Sofia always says with a smile.',
    wordCount: 65,
    focusGrammar: 'Present Simple (Third Person -s & Frequency Adverbs)',
    highlightedVocab: [
      { word: 'sketches', meaningEs: 'dibuja / hace un bosquejo' },
      { word: 'draws inspiration', meaningEs: 'se inspira / toma inspiración' },
      { word: 'steady', meaningEs: 'constante / firme' }
    ],
    quickQuestion: {
      question: '¿Por qué Sofía nunca se salta el desayuno?',
      options: [
        'Porque no tiene tiempo de almorzar.',
        'Porque considera que la energía es importante.',
        'Porque su estudio queda muy lejos.'
      ],
      correctIndex: 1,
      explanationEs: 'El texto dice textualmente: "She never skips breakfast because energy matters."'
    }
  },
  2: {
    id: 'sr-topic-2',
    topicOrder: 2,
    topicName: 'Past Simple: Regular & Irregular',
    title: 'A Detour in Lisbon',
    readingText: 'Last summer, Mateo traveled to Lisbon with only a small backpack. Yesterday, he found an old journal from that trip. He smiled when he read about the afternoon he got lost in Alfama. He asked an elderly baker for directions, but the man smiled and withdrew a handwritten map from his pocket. That small gesture saved his entire afternoon and turned into an unforgettable memory.',
    wordCount: 67,
    focusGrammar: 'Past Simple (traveled, found, withdrew, saved)',
    highlightedVocab: [
      { word: 'withdrew', meaningEs: 'sacó / extrajo (pasado de withdraw)' },
      { word: 'gesture', meaningEs: 'gesto' },
      { word: 'unforgettable', meaningEs: 'inolvidable' }
    ],
    quickQuestion: {
      question: '¿Qué hizo el panadero cuando Mateo le pidió direcciones?',
      options: [
        'Sacó un mapa hecho a mano de su bolsillo.',
        'Le dijo que tomara un tranvía.',
        'No le prestó atención.'
      ],
      correctIndex: 0,
      explanationEs: 'El texto menciona: "...the man smiled and withdrew a handwritten map from his pocket."'
    }
  },
  3: {
    id: 'sr-topic-3',
    topicOrder: 3,
    topicName: 'Present Continuous for Current Actions',
    title: 'Late Night at the Airport',
    readingText: 'Right now, Lucas is sitting at terminal four. Flight attendants are announcing final boarding calls while travelers are rushing past. Outside, heavy rain is falling on the tarmac. Lucas is currently drafting a message to his partner: "My plane is leaving soon. I am counting the hours until I see you." Every moment feels electric as the adventure begins.',
    wordCount: 61,
    focusGrammar: 'Present Continuous (is sitting, are announcing, is falling)',
    highlightedVocab: [
      { word: 'drafting', meaningEs: 'redactando / escribiendo un borrador' },
      { word: 'tarmac', meaningEs: 'pista de despegue/aterrizaje' },
      { word: 'rushing', meaningEs: 'apresurándose' }
    ],
    quickQuestion: {
      question: '¿Qué está haciendo Lucas en este momento en la terminal?',
      options: [
        'Comprando un café.',
        'Redactando un mensaje para su pareja.',
        'Buscando su pasaporte extraviado.'
      ],
      correctIndex: 1,
      explanationEs: 'El texto indica: "Lucas is currently drafting a message to his partner..."'
    }
  },
  4: {
    id: 'sr-topic-4',
    topicOrder: 4,
    topicName: 'Present Perfect vs Past Simple',
    title: 'The Silent Milestone',
    readingText: 'Elena has lived in three different countries, but she has never felt as grounded as she does today. In 2021, she moved to Montreal without speaking French. She struggled at first, but she persisted. Over the past five years, she has launched her own agency and has mentored dozens of students. "I have made mistakes," she admitted, "but each one taught me resilience."',
    wordCount: 66,
    focusGrammar: 'Present Perfect (has lived, has launched) vs Past Simple (moved, struggled)',
    highlightedVocab: [
      { word: 'grounded', meaningEs: 'centrada / con los pies en la tierra' },
      { word: 'persisted', meaningEs: 'persistió / perseveró' },
      { word: 'resilience', meaningEs: 'resiliencia / capacidad de superación' }
    ],
    quickQuestion: {
      question: '¿Cuál es la diferencia entre su llegada a Montreal y sus logros recientes?',
      options: [
        'Montreal ocurrió en un año puntual del pasado (2021), mientras que su agencia y mentorías son experiencias acumuladas hasta el presente.',
        'No hay diferencia, todo ocurrió en el mismo año.',
        'Elena aún no ha logrado fundar su agencia.'
      ],
      correctIndex: 0,
      explanationEs: 'El texto contrasta el tiempo cerrado en 2021 (Past Simple) con la trayectoria abierta hasta hoy (Present Perfect).'
    }
  },
  5: {
    id: 'sr-topic-5',
    topicOrder: 5,
    topicName: 'Modal Verbs of Obligation & Advice',
    title: 'A Medic\'s Rule',
    readingText: 'In emergency medicine, doctors must make critical decisions in seconds. You should never rush without checking vitals first. Nurses have to coordinate like clockwork. Dr. Thorne explains: "You must remain calm even when alarms sound. You ought to trust your training, but you have to communicate clearly with your team." Clear words save lives.',
    wordCount: 56,
    focusGrammar: 'Modals (must, should, have to, ought to)',
    highlightedVocab: [
      { word: 'vitals', meaningEs: 'signos vitales' },
      { word: 'like clockwork', meaningEs: 'con precisión milimétrica / como reloj' },
      { word: 'ought to', meaningEs: 'deberías (similar a should)' }
    ],
    quickQuestion: {
      question: 'Según el Dr. Thorne, ¿qué deben hacer los médicos ante una alarma?',
      options: [
        'Evacuar el edificio inmediatamente.',
        'Mantener la calma y comunicarse con claridad.',
        'Esperar la orden del director del hospital.'
      ],
      correctIndex: 1,
      explanationEs: '"You must remain calm even when alarms sound... you have to communicate clearly with your team."'
    }
  },
  6: {
    id: 'sr-topic-6',
    topicOrder: 6,
    topicName: 'Prepositions (In, On, At) & Preposition Stranding',
    title: 'The City I Fell in Love With',
    readingText: 'Elena arrived in Medellín in October. On Friday at 11:00 AM, she visited the studio her sister worked at. "Where are you from?" a local architect asked her warmly. Elena smiled and pointed at the map on the table. "I am from Spain, but this is the neighborhood I want to live in." Native prepositions always tell a story.',
    wordCount: 62,
    focusGrammar: 'Prepositions (In October, On Friday, at 11:00 AM, worked at, Where... from?, live in)',
    highlightedVocab: [
      { word: 'worked at', meaningEs: 'en el que trabajaba (preposición al final)' },
      { word: 'Where are you from?', meaningEs: '¿De dónde eres? (from al final)' },
      { word: 'live in', meaningEs: 'en el que vivir / residir' }
    ],
    quickQuestion: {
      question: 'En la frase "¿Where are you from?", ¿por qué la palabra "from" va al final?',
      options: [
        'Es un error de traducción.',
        'En inglés es la regla natural de Preposition Stranding para preguntas directas.',
        'Porque en inglés formal siempre se omite el verbo.'
      ],
      correctIndex: 1,
      explanationEs: 'En inglés natural la preposición se traslada al final de la pregunta: "Where are you from?".'
    }
  },
  7: {
    id: 'sr-topic-7',
    topicOrder: 7,
    topicName: 'The Conditional Mode & Would Architecture',
    title: 'The Blueprint of Possibility',
    readingText: 'If you had one extra hour today, how would you invest it? Santiago would recommend speaking practice. "I would love to explore a new city," Camila said with enthusiasm. Mónica smiled and replied, "I would dedicate that hour to reading." Would you choose comfort or continuous growth? The conditional mode transforms our deepest aspirations into clear conversations.',
    wordCount: 61,
    focusGrammar: 'The Conditional Mode (would invest, would recommend, would love to, would dedicate, would you choose)',
    highlightedVocab: [
      { word: 'would love to', meaningEs: 'me encantaría' },
      { word: 'aspirations', meaningEs: 'anhelos o metas futuras' },
      { word: 'invest', meaningEs: 'invertir tiempo o energía' }
    ],
    quickQuestion: {
      question: '¿Qué función cumple "would" en el texto al expresar deseos de Camila y Mónica?',
      options: [
        'Indica una orden estricta.',
        'Añade el sentido condicional (-ría) a los verbos para expresar deseos e hipótesis.',
        'Describe una acción que ocurrió en el pasado simple.'
      ],
      correctIndex: 1,
      explanationEs: 'Would es el operador condicional que transforma "love" en "encantaría" y "dedicate" en "dedicaría".'
    }
  },
  8: {
    id: 'sr-topic-8',
    topicOrder: 8,
    topicName: 'The Gerund: Turning Verbs into Things (-ING Architecture)',
    title: 'The Art of Showing Up',
    readingText: 'Learning English requires patience and steady commitment. "Thank you for coming to our eighth class," Santiago told the group. Before starting, Miguel shared his insights about consistent training. In English, turning an action into a thing requires -ing. Without practicing out loud, fluency stays frozen. After finishing the first month, they are ready for higher heights.',
    wordCount: 59,
    focusGrammar: 'The Gerund as a Noun & Post-Prepositions (Learning requires, Thank you for coming, Before starting, turning requires, Without practicing, After finishing)',
    highlightedVocab: [
      { word: 'for coming', meaningEs: 'por venir (preposición for + coming)' },
      { word: 'Without practicing', meaningEs: 'sin practicar (preposición without + practicing)' },
      { word: 'After finishing', meaningEs: 'después de terminar (preposición after + finishing)' }
    ],
    quickQuestion: {
      question: '¿Por qué los verbos llevan -ing en "for coming", "before starting" y "after finishing"?',
      options: [
        'Porque describen acciones continuas que están ocurriendo ahora mismo.',
        'Porque en inglés todo verbo que va después de una preposición debe llevar -ing obligatoriamente.',
        'Porque son verbos irregulares en pasado.'
      ],
      correctIndex: 1,
      explanationEs: 'Regla de oro: Después de cualquier preposición (for, before, after, without, in, on, at), el verbo siguiente siempre lleva -ing.'
    }
  },
  9: {
    id: 'sr-topic-9',
    topicOrder: 9,
    topicName: 'The Subjunctive Mode',
    title: 'The Executive Directive',
    readingText: 'During the strategic quarterly review, the CEO made an urgent announcement. "The market is moving quickly, so I strongly recommend that our team adapt immediately," she stated. It is essential that every manager submit their updated project timelines by tomorrow morning. Furthermore, the board demanded that security protocols remain strict across all locations. Clear directives inspire confident leadership.',
    wordCount: 63,
    focusGrammar: 'The Subjunctive Mode (recommend that our team adapt, essential that every manager submit, demanded that protocols remain)',
    highlightedVocab: [
      { word: 'recommend that our team adapt', meaningEs: 'recomiendo que nuestro equipo se adapte (sin -s)' },
      { word: 'essential that every manager submit', meaningEs: 'esencial que cada gerente envíe (sin -s)' },
      { word: 'demanded that protocols remain', meaningEs: 'exigió que los protocolos permanezcan (forma base)' }
    ],
    quickQuestion: {
      question: '¿Por qué los verbos "adapt" y "submit" no llevan la terminación "-s" en el texto?',
      options: [
        'Porque el texto está escrito en tiempo pasado.',
        'Porque en el modo subjuntivo con verbos como recommend o expresiones como essential that, el verbo subordinado queda siempre en forma base pura sin -s.',
        'Porque son verbos que no tienen tercera persona singular.'
      ],
      correctIndex: 1,
      explanationEs: 'En el modo subjuntivo, los verbos que siguen a cláusulas de recomendación o mandato ("recommend that...", "essential that...") no se conjugan con -s en tercera persona y van en su forma base pura.'
    }
  },
  10: {
    id: 'sr-topic-10',
    topicOrder: 10,
    topicName: 'Continuous Logic (-ing base)',
    title: 'Before Launching the App',
    readingText: 'Building a useful product requires patience. Before launching our update, we spent weeks testing every button. Speaking clearly in meetings matters, yet listening carefully matters even more. Right now, our team is improving the dashboard while collecting real feedback from early users.',
    wordCount: 44,
    focusGrammar: 'Continuous Logic & Gerunds (-ing as noun, after prepositions, and active progress)',
    highlightedVocab: [
      { word: 'launching', meaningEs: 'lanzar (después de preposición "before")' },
      { word: 'matters', meaningEs: 'importa / cuenta' },
      { word: 'feedback', meaningEs: 'retroalimentación' }
    ],
    quickQuestion: {
      question: '¿Por qué "launching" termina en -ing después de "before"?',
      options: [
        'Porque es una acción en pasado.',
        'Porque después de una preposición como "before", el verbo actúa como sustantivo (-ing).',
        'Porque siempre va después de "we".'
      ],
      correctIndex: 1,
      explanationEs: 'En inglés, todo verbo que sigue a una preposición (before, after, without, by) adopta la forma -ing.'
    }
  },
  11: {
    id: 'sr-topic-11',
    topicOrder: 11,
    topicName: 'Zero Conditional (Universal Truths)',
    title: 'The Coffee Rule',
    readingText: 'In software teams, habits shape results. If you skip clear documentation, new teammates get confused. Whenever our server detects high traffic, it scales automatically. Water boils if you heat it to 100 degrees, and code breaks when nobody tests edge cases.',
    wordCount: 44,
    focusGrammar: 'Zero Conditional (If / When + Present Simple, Present Simple)',
    highlightedVocab: [
      { word: 'shape', meaningEs: 'moldean / dan forma' },
      { word: 'scales', meaningEs: 'escala / se amplía' },
      { word: 'edge cases', meaningEs: 'casos límite o extremos' }
    ],
    quickQuestion: {
      question: '¿Qué expresa el Zero Conditional en este texto?',
      options: [
        'Deseos imposibles del pasado.',
        'Reglas generales y hechos que siempre ocurren bajo cierta condición.',
        'Planes para las próximas vacaciones.'
      ],
      correctIndex: 1,
      explanationEs: 'El Zero Conditional usa Presente Simple en ambas partes para expresar verdades universales o reglas constantes.'
    }
  },
  12: {
    id: 'sr-topic-12',
    topicOrder: 12,
    topicName: 'First Conditional (Real Predictions)',
    title: 'Friday Deadline',
    readingText: 'If we finish the landing page tonight, we will launch the campaign tomorrow morning. Unless the client requests extra changes, the team will deploy before noon. If you practice ten minutes daily, your speaking confidence will grow noticeably within three weeks.',
    wordCount: 43,
    focusGrammar: 'First Conditional (If / Unless + Present Simple, will + Base Verb)',
    highlightedVocab: [
      { word: 'unless', meaningEs: 'a menos que (if not)' },
      { word: 'deploy', meaningEs: 'desplegar / publicar' },
      { word: 'noticeably', meaningEs: 'notablemente' }
    ],
    quickQuestion: {
      question: '¿Qué significa "unless" en la segunda oración?',
      options: [
        'Siempre y cuando.',
        'A menos que / si no.',
        'Porque sí.'
      ],
      correctIndex: 1,
      explanationEs: '"Unless" equivale a "if not": "A menos que el cliente pida cambios extra...".'
    }
  },
  13: {
    id: 'sr-topic-13',
    topicOrder: 13,
    topicName: 'Second Conditional (Hypothetical Dreams)',
    title: 'Remote Freedom',
    readingText: 'If I lived near the ocean, I would work from a quiet balcony every morning. Many developers say they would relocate if their companies offered full remote flexibility. If she spoke fluent English, she would apply for that senior role without hesitation.',
    wordCount: 43,
    focusGrammar: 'Second Conditional (If + Past Simple, would + Base Verb)',
    highlightedVocab: [
      { word: 'relocate', meaningEs: 'mudarse / reubicarse' },
      { word: 'senior role', meaningEs: 'cargo avanzado / senior' },
      { word: 'without hesitation', meaningEs: 'sin dudarlo' }
    ],
    quickQuestion: {
      question: '¿Por qué el texto usa "lived" y "spoke" si habla del presente o futuro?',
      options: [
        'Porque son situaciones hipotéticas o imaginarias (Second Conditional).',
        'Porque ocurrieron hace diez años.',
        'Porque es un error de conjugación.'
      ],
      correctIndex: 0,
      explanationEs: 'El Second Conditional usa el pasado simple en la condición para marcar distancia de la realidad (hipótesis) junto con "would".'
    }
  },
  14: {
    id: 'sr-topic-14',
    topicOrder: 14,
    topicName: 'Third Conditional (Forensic Past)',
    title: 'The Missed Flight',
    readingText: 'If Marco had checked his email earlier, he would have seen the gate change. Because he arrived late, he missed the morning flight to Madrid. If he had taken a taxi instead of the bus, he would have boarded on time.',
    wordCount: 42,
    focusGrammar: 'Third Conditional (If + had + Past Participle, would have + Past Participle)',
    highlightedVocab: [
      { word: 'gate change', meaningEs: 'cambio de puerta de embarque' },
      { word: 'instead of', meaningEs: 'en lugar de' },
      { word: 'boarded', meaningEs: 'abordado' }
    ],
    quickQuestion: {
      question: '¿Se puede cambiar lo que le pasó a Marco?',
      options: [
        'Sí, todavía está a tiempo de tomar ese vuelo.',
        'No, el Third Conditional analiza un pasado cerrado que ya no se puede cambiar.',
        'Sí, si toma el autobús mañana.'
      ],
      correctIndex: 1,
      explanationEs: 'El Third Conditional sirve para reflexionar sobre hechos pasados que ocurrieron de otra forma.'
    }
  },
  15: {
    id: 'sr-topic-15',
    topicOrder: 15,
    topicName: 'Mixed Conditionals',
    title: 'The Choice Five Years Ago',
    readingText: 'If Sofia had accepted that scholarship five years ago, she would be living in Berlin today. Past decisions often shape our present reality. Similarly, if I were more organized, I would have finished yesterday’s report before dinner.',
    wordCount: 38,
    focusGrammar: 'Mixed Conditionals (Past Condition → Present Result & General Trait → Past Result)',
    highlightedVocab: [
      { word: 'scholarship', meaningEs: 'beca de estudios' },
      { word: 'similarly', meaningEs: 'de manera similar' },
      { word: 'trait', meaningEs: 'rasgo / característica' }
    ],
    quickQuestion: {
      question: '¿Qué conecta la primera oración ("had accepted... would be living today")?',
      options: [
        'Una decisión del pasado con una consecuencia en el presente.',
        'Dos eventos futuros.',
        'Dos rutinas diarias.'
      ],
      correctIndex: 0,
      explanationEs: 'El Mixed Conditional cruza tiempos: una condición pasada ("had accepted") con un resultado actual ("would be living today").'
    }
  },
  16: {
    id: 'sr-topic-16',
    topicOrder: 16,
    topicName: 'The Subjunctive Mode',
    title: 'Boardroom Standards',
    readingText: 'The director insisted that every applicant submit a portfolio before Tuesday. It is vital that each candidate arrive ten minutes early for the interview. Our policy requires that a mentor review all notes promptly.',
    wordCount: 35,
    focusGrammar: 'Subjunctive (insist/require/vital that + Subject + Base Verb)',
    highlightedVocab: [
      { word: 'applicant', meaningEs: 'postulante / candidato' },
      { word: 'vital', meaningEs: 'fundamental / indispensable' },
      { word: 'promptly', meaningEs: 'prontamente / sin demora' }
    ],
    quickQuestion: {
      question: '¿Por qué dice "applicant submit" y no "submits"?',
      options: [
        'Porque "applicant" es plural.',
        'Porque tras "insisted that" se usa el modo subjuntivo (verbo en forma base pura).',
        'Porque está en pasado simple.'
      ],
      correctIndex: 1,
      explanationEs: 'En inglés formal, tras verbos o adjetivos de exigencia/importancia ("insist that", "vital that"), el verbo queda en forma base.'
    }
  },
  17: {
    id: 'sr-topic-17',
    topicOrder: 17,
    topicName: 'The 4 Verbal Modes Map (Full Anatomy)',
    title: 'Four Ways to Express One Idea',
    readingText: 'Speakers shift modes constantly. You state a fact: "She leads the team." You give a command: "Lead with clarity." You express a condition: "If she led today, we would win." Understanding all four modes turns rigid grammar into natural instinct.',
    wordCount: 41,
    focusGrammar: 'Indicative, Imperative, Conditional & Subjunctive Modes',
    highlightedVocab: [
      { word: 'shift', meaningEs: 'cambian / alternan' },
      { word: 'clarity', meaningEs: 'claridad' },
      { word: 'rigid', meaningEs: 'rígida' }
    ],
    quickQuestion: {
      question: '¿Qué modo verbal aparece en "Lead with clarity"?',
      options: [
        'Modo Imperativo (orden o instrucción directa).',
        'Modo Condicional.',
        'Modo Pasado.'
      ],
      correctIndex: 0,
      explanationEs: 'El imperativo arranca directamente con el verbo en forma base sin sujeto explícito.'
    }
  },
  18: {
    id: 'sr-topic-18',
    topicOrder: 18,
    topicName: 'The Actors (Subject vs Object Pronouns)',
    title: 'Who Helps Whom?',
    readingText: 'Carlos called Elena because he needed her advice. She sent him the updated contract and told us to review it carefully. When a pronoun performs the action, use subject form; when it receives the action, switch to object form.',
    wordCount: 40,
    focusGrammar: 'Subject Pronouns (he, she, we) vs Object Pronouns (him, her, us, it)',
    highlightedVocab: [
      { word: 'advice', meaningEs: 'consejo (incontable en inglés)' },
      { word: 'updated', meaningEs: 'actualizado' },
      { word: 'performs', meaningEs: 'ejecuta / realiza' }
    ],
    quickQuestion: {
      question: 'En "She sent him the contract", ¿qué función cumple "him"?',
      options: [
        'Es quien realiza la acción.',
        'Es el pronombre objeto que recibe la acción.',
        'Es un adjetivo posesivo.'
      ],
      correctIndex: 1,
      explanationEs: '"She" realiza la acción (sujeto) y "him" la recibe (objeto).'
    }
  },
  19: {
    id: 'sr-topic-19',
    topicOrder: 19,
    topicName: 'Possession Architecture',
    title: 'Whose Laptop Is This?',
    readingText: 'This sleek laptop is mine, while the notebook on the desk is Ana’s. Our team’s goal is simple: deliver clean work on time. Remember that "its" shows possession, whereas "it’s" always stands for "it is" or "it has".',
    wordCount: 40,
    focusGrammar: 'Possessive Adjectives, Possessive Pronouns, Saxon Genitive (\'s) & its vs it\'s',
    highlightedVocab: [
      { word: 'sleek', meaningEs: 'elegante / estilizado' },
      { word: 'whereas', meaningEs: 'mientras que' },
      { word: 'stands for', meaningEs: 'significa / equivale a' }
    ],
    quickQuestion: {
      question: '¿Cuál es la diferencia clave entre "its" e "it’s"?',
      options: [
        'No hay diferencia.',
        '"its" indica posesión (su) y "it’s" es la contracción de "it is" o "it has".',
        '"its" es plural y "it’s" es singular.'
      ],
      correctIndex: 1,
      explanationEs: 'Nunca lleva apóstrofo el posesivo "its"; el apóstrofo en "it’s" siempre indica contracción.'
    }
  },
  20: {
    id: 'sr-topic-20',
    topicOrder: 20,
    topicName: 'Checkpoint 1: The B2 Core Review',
    title: 'Ready for Real Conversations',
    readingText: 'Over the past month, you have connected time words, conditionals, pronouns, and natural rhythms. If you keep practicing daily, you will notice fewer pauses when speaking. Consistency beats perfection every single time.',
    wordCount: 34,
    focusGrammar: 'Core Integration: Present Perfect + First Conditional + Gerunds',
    highlightedVocab: [
      { word: 'consistency', meaningEs: 'constancia' },
      { word: 'beats', meaningEs: 'supera / vence' },
      { word: 'pauses', meaningEs: 'pausas / bloqueos' }
    ],
    quickQuestion: {
      question: '¿Qué mensaje resume el Checkpoint 1?',
      options: [
        'Solo hablar cuando la gramática sea perfecta.',
        'La constancia diaria supera a la perfección.',
        'Evitar practicar hasta terminar los 60 temas.'
      ],
      correctIndex: 1,
      explanationEs: '"Consistency beats perfection every single time."'
    }
  }
}

export function getSeededShortReading(topicOrder: number, topicName?: string): ShortReadingItem | null {
  if (SEEDED_SHORT_READINGS[topicOrder]) {
    return SEEDED_SHORT_READINGS[topicOrder]
  }

  // Generar una lectura de respaldo sintética y limpia si no está en las primeras 5
  return {
    id: `sr-topic-${topicOrder}`,
    topicOrder,
    topicName: topicName || `Tema #${topicOrder}`,
    title: `Spotlight on ${topicName || 'Language Mastery'}`,
    readingText: `Language mastery comes from daily micro-habits. When you study English, you must practice speaking out loud. Yesterday is gone, but today offers a fresh opportunity. Focus on one structure at a time, listen carefully to native rhythms, and apply new vocabulary immediately. Small steps taken every day create massive fluency over time.`,
    wordCount: 55,
    focusGrammar: topicName || 'Active Communication & Syntax',
    highlightedVocab: [
      { word: 'micro-habits', meaningEs: 'micro-hábitos diarios' },
      { word: 'rhythms', meaningEs: 'ritmos naturales' },
      { word: 'massive', meaningEs: 'sólido / de gran escala' }
    ],
    quickQuestion: {
      question: '¿Cuál es la clave según el texto para construir fluidez?',
      options: [
        'Memorizar listas extensas de gramática.',
        'Dar pasos pequeños y constantes todos los días.',
        'Estudiar únicamente una vez por semana.'
      ],
      correctIndex: 1,
      explanationEs: 'El texto enfatiza: "Small steps taken every day create massive fluency over time."'
    }
  }
}
