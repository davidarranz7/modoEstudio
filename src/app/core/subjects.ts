export interface Theme {
  id: number;
  name: string;
  description: string;
}

export interface Subject {
  id: string;
  shortName: string;
  name: string;
  description: string;
  themes: Theme[];
}

export const SUBJECTS: Subject[] = [
  {
    id: 'despregamento',
    shortName: 'DAW',
    name: 'Despregamento de Apps. Web',
    description: 'Arquitecturas web, virtualización, Apache, HTTPS, seguridad y administración de servidores.',
    themes: [
      { id: 1, name: 'Implantación de arquitecturas web', description: 'Cliente-servidor, SPA, SSR, PWA, microservicios, nube y contenedores' },
      { id: 2, name: 'Administración de servidores web', description: 'Apache, VirtualHosts, directivas, HTTPS, autenticación, logs, monitorización y LDAP' }
    ]
  },
  {
    id: 'dwcs',
    shortName: 'DWCS',
    name: 'Desenvolvemento Web Contorno Servidor',
    description: 'Arquitecturas web, teoría de PHP, cookies, sesiones, autenticación y roles.',
    themes: [
      { id: 1, name: 'Selección de arquitecturas e ferramentas de programación', description: 'Cliente y servidor, tecnologías y plataformas web' },
      { id: 2, name: 'Programación Web con PHP', description: 'Sintaxis, arrays, formularios, funciones y ámbito de variables' },
      { id: 3, name: 'Mantemento do estado. Autenticación e roles', description: 'HTTP, cookies, sesiones, autenticación y autorización' }
    ]
  }
];
export const DEFAULT_SUBJECT_ID = 'despregamento';
export function findSubject(id: string): Subject | undefined {
  return SUBJECTS.find(subject => subject.id === id);
}
export function themeName(subjectId: string, themeId: number): string {
  return findSubject(subjectId)?.themes.find(theme => theme.id === themeId)?.name ?? `Tema ${themeId}`;
}
