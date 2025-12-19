export const API_BASE_URL = 'http://localhost:5258/';

export const ITEMS_PER_PAGE = {
  ARTISTS: 5,
  PAINTINGS: 6,
  EXHIBITIONS: 4
};

export const PAINTING_STATUS = {
  AVAILABLE: 0,
  SOLD: 1,
  ON_EXHIBITION: 2
};

export const EXHIBITION_STATUS = {
  PLANNED: 0,
  ACTIVE: 1,
  COMPLETED: 2
};

export const PAINTING_STATUS_LABELS = {
  [PAINTING_STATUS.AVAILABLE]: 'Доступна',
  [PAINTING_STATUS.SOLD]: 'Продана',
  [PAINTING_STATUS.ON_EXHIBITION]: 'На виставці'
};

export const EXHIBITION_STATUS_LABELS = {
  [EXHIBITION_STATUS.PLANNED]: 'Заплановано',
  [EXHIBITION_STATUS.ACTIVE]: 'Активна',
  [EXHIBITION_STATUS.COMPLETED]: 'Завершена'
};