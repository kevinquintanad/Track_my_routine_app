export const INITIAL_ROUTINE = {
  id: 'routine-estetica-v1',
  name: 'Rutina Estética Completa',
  description: 'Rutina de 6 días diseñada para maximizar tu estética entrenando todo el cuerpo con enfoque en proporción, V-taper y definición.',
  duration: '12 semanas',
  level: 'Intermedio',
  frequency: '6 días por semana',
  objective: 'Físico estético y equilibrado',
  createdAt: Date.now(),
  isActive: true,
  days: [
    {
      id: 'day-1',
      number: 1,
      name: 'PUSH',
      focus: 'Pecho + Hombro (Enfoque Lateral)',
      color: '#FF3B30',
      icon: '💪',
      tips: [
        'En presses: baja controlado y sube explosivo.',
        'En elevaciones laterales: sube hasta la línea del hombro.',
        'Codos ligeramente flexionados y controla la bajada.'
      ],
      exercises: [
        {
          id: 'ex-1-1',
          name: 'Press Inclinado Mancuernas',
          sets: 4,
          reps: '8-10',
          rest: '90 seg',
          weight: '20-30 kg por mancuerna'
        },
        {
          id: 'ex-1-2',
          name: 'Press Banca',
          sets: 3,
          reps: '6-8',
          rest: '90 seg',
          weight: '40-60 kg'
        },
        {
          id: 'ex-1-3',
          name: 'Aperturas en Polea',
          sets: 3,
          reps: '12-15',
          rest: '60 seg',
          weight: '8-12 kg por lado'
        },
        {
          id: 'ex-1-4',
          name: 'Elevaciones Laterales Mancuernas',
          sets: 4,
          reps: '15',
          rest: '45 seg',
          weight: '6-10 kg'
        },
        {
          id: 'ex-1-5',
          name: 'Laterales en Polea Unilateral',
          sets: 3,
          reps: '15',
          rest: '45 seg',
          weight: '6-10 kg por lado'
        }
      ]
    },
    {
      id: 'day-2',
      number: 2,
      name: 'PULL',
      focus: 'Espalda + Bíceps',
      color: '#34C759',
      icon: '🏋️',
      tips: [
        'En dominadas: activa escápulas y pecho hacia la barra.',
        'En remos: espalda recta y lleva los codos hacia atrás.',
        'Siente el estiramiento en cada repetición.'
      ],
      exercises: [
        {
          id: 'ex-2-1',
          name: 'Dominadas (Agarre Abierto)',
          sets: 4,
          reps: '6-10',
          rest: '90 seg',
          weight: 'Peso corporal (+lastre si puedes)'
        },
        {
          id: 'ex-2-2',
          name: 'Remo con Barra',
          sets: 4,
          reps: '8-10',
          rest: '90 seg',
          weight: '50-70 kg'
        },
        {
          id: 'ex-2-3',
          name: 'Jalón al Pecho (Agarre Abierto)',
          sets: 3,
          reps: '12',
          rest: '60 seg',
          weight: '40-60 kg'
        },
        {
          id: 'ex-2-4',
          name: 'Face Pull en Polea',
          sets: 3,
          reps: '15',
          rest: '45 seg',
          weight: '15-25 kg'
        },
        {
          id: 'ex-2-5',
          name: 'Curl de Bíceps con Mancuernas',
          sets: 3,
          reps: '10-12',
          rest: '60 seg',
          weight: '10-16 kg por mancuerna'
        }
      ]
    },
    {
      id: 'day-3',
      number: 3,
      name: 'PIERNA',
      focus: 'Fuerza + Estética',
      color: '#FF9500',
      icon: '🦵',
      tips: [
        'Profundidad en sentadilla: baja hasta que tus muslos estén paralelos o más.',
        'En peso muerto rumano: sensación en isquios, espalda neutra.',
        'Controla la bajada en cada repetición.'
      ],
      exercises: [
        {
          id: 'ex-3-1',
          name: 'Sentadilla con Barra',
          sets: 4,
          reps: '6-8',
          rest: '120 seg',
          weight: '60-90 kg'
        },
        {
          id: 'ex-3-2',
          name: 'Prensa de Piernas',
          sets: 3,
          reps: '10',
          rest: '90 seg',
          weight: '120-180 kg'
        },
        {
          id: 'ex-3-3',
          name: 'Peso Muerto Rumano',
          sets: 3,
          reps: '10',
          rest: '90 seg',
          weight: '50-70 kg'
        },
        {
          id: 'ex-3-4',
          name: 'Extensión de Cuádriceps',
          sets: 3,
          reps: '15',
          rest: '60 seg',
          weight: '25-40 kg'
        },
        {
          id: 'ex-3-5',
          name: 'Curl Femoral Acostado',
          sets: 3,
          reps: '12-15',
          rest: '60 seg',
          weight: '25-40 kg'
        },
        {
          id: 'ex-3-6',
          name: 'Gemelos de Pie',
          sets: 4,
          reps: '15-20',
          rest: '45 seg',
          weight: '20-40 kg'
        }
      ]
    },
    {
      id: 'day-4',
      number: 4,
      name: 'HOMBRO',
      focus: 'Especialización (Anchura)',
      color: '#007AFF',
      icon: '🎯',
      tips: [
        'Enfócate en la tensión constante del deltoides lateral.',
        'No subas por encima de la línea del hombro.',
        'Descanso corto = más congestión y estímulo.'
      ],
      exercises: [
        {
          id: 'ex-4-1',
          name: 'Elevaciones Laterales Mancuernas',
          sets: 5,
          reps: '15',
          rest: '45 seg',
          weight: '6-10 kg'
        },
        {
          id: 'ex-4-2',
          name: 'Laterales en Polea Unilateral',
          sets: 4,
          reps: '15',
          rest: '45 seg',
          weight: '6-10 kg por lado'
        },
        {
          id: 'ex-4-3',
          name: 'Elevaciones Laterales en Máquina',
          sets: 4,
          reps: '15',
          rest: '45 seg',
          weight: '15-25 kg'
        },
        {
          id: 'ex-4-4',
          name: 'Pájaros en Polea (Rear Delts)',
          sets: 3,
          reps: '15',
          rest: '45 seg',
          weight: '10-15 kg'
        }
      ]
    },
    {
      id: 'day-5',
      number: 5,
      name: 'UPPER',
      focus: 'Equilibrio + Volumen',
      color: '#AF52DE',
      icon: '⚡',
      tips: [
        'Sesión para dar volumen sin fatigar el sistema nervioso.',
        'Mantén buena forma y controla cada repetición.'
      ],
      exercises: [
        {
          id: 'ex-5-1',
          name: 'Press Inclinado con Mancuernas',
          sets: 3,
          reps: '10',
          rest: '90 seg',
          weight: '18-26 kg por mancuerna'
        },
        {
          id: 'ex-5-2',
          name: 'Jalón al Pecho (Agarre Neutro)',
          sets: 3,
          reps: '12',
          rest: '60 seg',
          weight: '40-60 kg'
        },
        {
          id: 'ex-5-3',
          name: 'Press Militar Mancuernas',
          sets: 3,
          reps: '10',
          rest: '60 seg',
          weight: '12-20 kg por mancuerna'
        },
        {
          id: 'ex-5-4',
          name: 'Elevaciones Laterales',
          sets: 4,
          reps: '20',
          rest: '45 seg',
          weight: '6-8 kg'
        },
        {
          id: 'ex-5-5',
          name: 'Tríceps en Polea (Cuerda)',
          sets: 3,
          reps: '12-15',
          rest: '45 seg',
          weight: '15-25 kg'
        }
      ]
    },
    {
      id: 'day-6',
      number: 6,
      name: 'PUMP',
      focus: 'Bombeo y Definición',
      color: '#FF2D55',
      icon: '🔥',
      tips: [
        'Enfócate en la conexión mente-músculo.',
        'Respiración controlada y ejecución estricta.',
        'Este día es para mejorar la definición y vascularidad.'
      ],
      exercises: [
        {
          id: 'ex-6-1',
          name: 'Laterales 100 Reps (Total)',
          sets: 1,
          reps: '100',
          rest: 'Reposo mínimo',
          weight: '6-8 kg'
        },
        {
          id: 'ex-6-2',
          name: 'Curl de Bíceps (Concentrado)',
          sets: 3,
          reps: '12',
          rest: '45 seg',
          weight: '10-14 kg'
        },
        {
          id: 'ex-6-3',
          name: 'Fondos en Banco',
          sets: 3,
          reps: '15',
          rest: '45 seg',
          weight: 'Peso corporal (+lastre si puedes)'
        },
        {
          id: 'ex-6-4',
          name: 'Extensión de Tríceps en Polea',
          sets: 3,
          reps: '12',
          rest: '45 seg',
          weight: '15-25 kg'
        },
        {
          id: 'ex-6-5',
          name: 'Abdominales (Circuito)',
          sets: 3,
          reps: '15-20 por ejercicio',
          rest: '30 seg',
          weight: 'Peso corporal'
        }
      ]
    }
  ]
}
