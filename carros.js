// Tabla propia de Grub (Bala 2 - Calibrado) sin offset extra
const TABLA_GRUB_70 = {
    1: 0.68, 2: 0.95, 3: 1.17, 4: 1.32, 5: 1.70,
    6: 1.80, 7: 1.90, 8: 2.00, 9: 2.11, 10: 2.22,
    11: 2.30, 12: 2.38, 13: 2.45, 14: 2.53, 15: 2.60,
    16: 2.70, 17: 2.80, 18: 2.90, 19: 3.00, 20: 3.10,
    21: 3.17, 22: 3.24, 23: 3.31, 24: 3.38, 25: 3.45,
    26: 3.52, 27: 3.58, 28: 3.64, 29: 3.70, 30: 3.76,
    31: 3.82, 32: 3.88, 33: 3.94, 34: 4.00, 35: 4.00,
    36: 4.00, 37: 4.00, 38: 4.00, 39: 4.00, 40: 4.00
};

// Tabla base general (Turtle / Armor / A.Sate y respaldo para los demás carros)
const TABLA_REGLA_20 = {
    1: 0.68, 2: 0.95, 3: 1.17, 4: 1.32, 5: 1.51,
    6: 1.66, 7: 1.79, 8: 1.91, 9: 2.03, 10: 2.15,
    11: 2.25, 12: 2.32, 13: 2.45, 14: 2.52, 15: 2.60,
    16: 2.70, 17: 2.78, 18: 2.90, 19: 2.97, 20: 3.02,
    21: 3.09, 22: 3.16, 23: 3.23, 24: 3.30, 25: 3.37,
    26: 3.44, 27: 3.50, 28: 3.57, 29: 3.63, 30: 3.69,
    31: 3.75, 32: 3.81, 33: 3.87, 34: 3.93, 35: 3.99,
    36: 3.95, 37: 4.02, 38: 4.00, 39: 3.98, 40: 3.97
};

// Tabla real de Boomer Base 70 (de Tabla-de-BoomeranGggg.docx / BMR)
const TABLA_BOOMER_70 = {
    1: 0.55, 2: 0.87, 3: 1.06, 4: 1.22, 5: 1.37,
    6: 1.50, 7: 1.62, 8: 1.73, 9: 1.84, 10: 1.94,
    11: 2.03, 12: 2.12, 13: 2.20, 14: 2.29, 15: 2.37,
    16: 2.45, 17: 2.53, 18: 2.60, 19: 2.67, 20: 2.74,
    21: 2.80, 22: 2.87, 23: 2.94, 24: 3.00, 25: 3.05,
    26: 3.12, 27: 3.18, 28: 3.21, 29: 3.30, 30: 3.35,
    31: 3.41, 32: 3.47, 33: 3.52, 34: 3.58, 35: 3.63,
    36: 3.65, 37: 3.70, 38: 3.76, 39: 3.83, 40: 3.88
};

// Tabla real de Nak Base 70 (de Tablas-varias.xlsx -> hoja NK)
const TABLA_NAK_70 = {
    10: 2.43, 11: 2.55, 12: 2.62, 13: 2.75, 14: 2.82,
    15: 2.90, 16: 3.00, 17: 3.08, 18: 3.20, 19: 3.24,
    20: 3.30, 21: 3.38, 22: 3.45, 23: 3.53, 24: 3.60,
    25: 3.68, 26: 3.76, 27: 3.83, 28: 3.91, 29: 3.98,
    30: 4.06
};

// Factores del reloj de viento (32 nodos) - Nodos 17, 18 y 19 ajustados
const FACTORES_VIENTO = [
    0.2, 0.1, 0.1, 0.18, 0.28, 0.45, 0.5, 0.6,
    0.67, 0.65, 0.6, 0.6, 0.6, 0.55, 0.5, 0.25,
    0.2, 0.22, 0.25, 0.25, 0.25, 0.35, 0.5, 0.6,
    0.68, 0.7, 0.7, 0.7, 0.68, 0.6, 0.5, 0.35
];

// Cada carro separado con su propia fórmula / tabla
const GRUPOS_CARROS = [
    {
        id: 'grub',
        nombre: 'Grub (Bala 2 - Calibrado)',
        offset70: 0.00,
        tabla: TABLA_GRUB_70
    },
    {
        id: 'boomer',
        nombre: 'Boomer (Base 70 Propia)',
        offset70: 0.00,
        tabla: TABLA_BOOMER_70
    },
    {
        id: 'turtle',
        nombre: 'Turtle / Armor / A.Sate (0.00)',
        offset70: 0.00,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'jd_ice_knight',
        nombre: 'JD / Ice / Knight (-0.25)',
        offset70: -0.25,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'lightning_aduka',
        nombre: 'Lightning / Aduka / Kalssidon (-0.20)',
        offset70: -0.20,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'mage',
        nombre: 'Mage (-0.10)',
        offset70: -0.10,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'nak',
        nombre: 'Nak (Tabla Propia 10-30)',
        offset70: 0.00,
        tabla: TABLA_NAK_70
    },
    {
        id: 'raon',
        nombre: 'Raon (+0.10)',
        offset70: 0.10,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'jfrog',
        nombre: 'J. Frog (-0.55)',
        offset70: -0.55,
        tabla: TABLA_REGLA_20
    },
    {
        id: 'triko',
        nombre: 'Triko S1 (+0.12)',
        offset70: 0.12,
        tabla: TABLA_REGLA_20
    }
];
