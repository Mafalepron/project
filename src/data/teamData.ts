export interface TeamMember {
  name: string;
  role: string;
  description: string;
  initial: string;
  style: string;
}

export const team: TeamMember[] = [
  {
    name: 'Юлия Никитина',
    role: 'Основатель и креативный директор',
    description: 'Идейный вдохновитель агентства. Лично контролирует качество каждого проекта и отвечает за творческую концепцию.',
    initial: 'Ю',
    style: 'polaroid'
  },
  {
    name: 'Александр',
    role: 'Руководитель музыкального направления',
    description: 'Курирует пул талантливых музыкантов Петербурга, формирует line-up и организует концертные программы.',
    initial: 'А',
    style: 'cassette'
  },
  {
    name: 'Ираклий',
    role: 'Руководитель направления видеографии',
    description: 'Специалист по мультимедиа контенту. Создает рилсы, видеоклипы и отвечает за видеосопровождение событий.',
    initial: 'И',
    style: 'film'
  }
];
