// Médicos de ejemplo. Los tres primeros vienen de db.js del proyecto original.
// n nombre · e especialidad · p piso · c consultorio · t tarifa · i/f horario · k variante de avatar
export const MED = [
  { id: 1, n: 'Dra. Laura Ríos', e: 'Cardiología', p: 2, c: '204', t: 350, i: '09:00', f: '13:00', k: 0 },
  { id: 2, n: 'Dr. Jorge Medina', e: 'Cardiología', p: 2, c: '207', t: 320, i: '09:00', f: '13:00', k: 1 },
  { id: 3, n: 'Dra. Ana Salas', e: 'Pediatría', p: 3, c: '311', t: 300, i: '09:00', f: '13:00', k: 2 },
  { id: 4, n: 'Dr. Ricardo Beltrán', e: 'Pediatría', p: 3, c: '312', t: 300, i: '10:00', f: '14:00', k: 3 },
  { id: 5, n: 'Dr. Héctor Lozano', e: 'Medicina general', p: 1, c: '102', t: 250, i: '08:00', f: '12:00', k: 4 },
  { id: 6, n: 'Dra. Mariana Cuevas', e: 'Medicina general', p: 1, c: '103', t: 250, i: '12:00', f: '16:00', k: 5 },
  { id: 7, n: 'Dr. Andrés Villalobos', e: 'Dermatología', p: 1, c: '108', t: 380, i: '11:00', f: '15:00', k: 6 },
  { id: 8, n: 'Dra. Valeria Montes', e: 'Dermatología', p: 1, c: '109', t: 380, i: '09:00', f: '13:00', k: 7 },
  { id: 9, n: 'Dra. Paola Ibarra', e: 'Ginecología', p: 2, c: '210', t: 400, i: '09:30', f: '13:30', k: 8 },
  { id: 10, n: 'Dra. Teresa Quiñones', e: 'Ginecología', p: 2, c: '211', t: 400, i: '13:00', f: '17:00', k: 9 },
  { id: 11, n: 'Dr. Samuel Ortega', e: 'Oftalmología', p: 2, c: '215', t: 420, i: '09:00', f: '13:00', k: 10 },
  { id: 12, n: 'Dr. Iván Carrillo', e: 'Traumatología', p: 1, c: '120', t: 450, i: '10:00', f: '14:00', k: 11 },
  { id: 13, n: 'Dra. Lucía Fernández', e: 'Neurología', p: 3, c: '305', t: 480, i: '09:00', f: '13:00', k: 12 },
  { id: 14, n: 'Dr. Gustavo Herrera', e: 'Endocrinología', p: 3, c: '308', t: 430, i: '11:00', f: '15:00', k: 13 },
  { id: 15, n: 'Dra. Karla Medrano', e: 'Nutrición', p: 1, c: '115', t: 280, i: '08:30', f: '12:30', k: 14 },
  { id: 16, n: 'Dr. Emilio Navarro', e: 'Psicología', p: 3, c: '320', t: 350, i: '15:00', f: '19:00', k: 15 },
  { id: 17, n: 'Dra. Rosa Elena Campos', e: 'Geriatría', p: 2, c: '218', t: 350, i: '09:00', f: '13:00', k: 16 },
  { id: 18, n: 'Dr. Fernando Quezada', e: 'Otorrinolaringología', p: 2, c: '220', t: 400, i: '12:00', f: '16:00', k: 17 },
  { id: 19, n: 'Dra. Daniela Rangel', e: 'Odontología', p: 1, c: '125', t: 300, i: '09:00', f: '13:00', k: 18 },
  { id: 20, n: 'Dr. Pablo Arriaga', e: 'Urología', p: 3, c: '330', t: 450, i: '10:00', f: '14:00', k: 19 },
];

export const ESP = ['Todas', ...new Set(MED.map((m) => m.e))];
export const DUR = 30; // RF13: citas de 30 minutos
export const HMIN = 24; // RF14: cancelar con 24 h de anticipación
