// const express = require('express');
// const http = require('http');
// const cors = require('cors');
// const { Server } = require('socket.io');

// const app = express();
// const server = http.createServer(app);

// app.use(cors());
// app.use(express.json());

// const io = new Server(server, {
//   cors: {
//     origin: ["*"],
//     methods: ["GET", "POST"]
//   }
// });

// // LISTA DE GROSERÍAS
// const groserias = [
//   'puta', 'puto', 'putas', 'putos', 'mierda', 'mierdas',
//   'idiota', 'idiotas', 'imbecil', 'imbécil', 'imbeciles', 'imbéciles',
//   'estupido', 'estúpido', 'estupida', 'estúpida', 'estupidos', 'estúpidos',
//   'pendejo', 'pendeja', 'pendejos', 'pendejas',
//   'cabron', 'cabrón', 'cabrona', 'cabrones',
//   'hijueputa', 'hijueputas', 'hp', 'hpta', 'hpts',
//   'gonorrea', 'gonorreas', 'marica', 'marico', 'maricas', 'maricos',
//   'malparido', 'malparida', 'malparidos', 'malparidas',
//   'caremonda', 'careverga', 'carechimba', 'careculo',
//   'cacorro', 'cacorra', 'lambon', 'lambón', 'lamberica',
//   'mk', 'mka', 'mrk', 'marik', 'marik4', 'pirobo', 'piroba', 'perra', 'perro',
//   'chinga', 'chingar', 'chingado', 'chingada', 'chingados', 'chingadas',
//   'pinche', 'culero', 'culera', 'verga', 'vergas',
//   'no mames', 'nomames', 'mamon', 'mamón', 'pendejada',
//   'gilipollas', 'gilipolla', 'capullo', 'cabronazo',
//   'coño', 'hostia', 'joder', 'subnormal',
//   'boludo', 'boluda', 'pelotudo', 'pelotuda', 'forro',
//   'la concha', 'conchudo', 'conchuda',
//   'weon', 'weona', 'huevon', 'huevón', 'huevona',
//   'culiao', 'culiada', 'culiado',
//   'culo', 'culo roto', 'vergazo', 'picha', 'pene', 'pito', 'teta', 'tetas',
//   'animal', 'bruto', 'burro', 'bestia',
//   'loco', 'loca', 'payaso', 'payasa',
//   'baboso', 'babosa', 'bobo', 'boba',
//   'tarado', 'tarada', 'retrasado', 'retrasada',
//   'infeliz', 'fracasado', 'fracasada',
//   'basura', 'escoria',
//   'pta', 'ptm', 'hdp', 'hdputa', 'hpq',
//   'ctm', 'ctmre', 'qlo', 'qliao',
//   'vrg', 'vrga', 'mrd', 'mierd',
//   'gonorre4', 'hijuemadre', 'malp', 'mlp',
//   'idiot', 'imbcl', 'estpd'
// ];

// const filtrarGroserias = (texto) => {
//   let textoFiltrado = texto;
//   groserias.forEach(palabra => {
//     const regex = new RegExp('\\b' + palabra + '\\b', 'gi');
//     textoFiltrado = textoFiltrado.replace(regex, '****');
//   });
//   return textoFiltrado;
// };

// const contieneGroseria = (texto) => {
//   return groserias.some(palabra =>
//     texto.toLowerCase().includes(palabra.toLowerCase())
//   );
// };

// let notas = [];
// const TAMANO_NOTA = 180;
// const TABLERO_ANCHO = 3000;
// const TABLERO_ALTO = 2000;
// const MARGEN = 15;

// io.on('connection', (socket) => {
//   console.log('👤 Usuario conectado:', socket.id);
  
//   socket.emit('notas-iniciales', notas);

//   socket.on('nueva-nota', (data) => {
//     const { texto, color, fuente, colorTexto, userId, x, y } = data;
    
//     if (!texto || texto.trim() === '') {
//       socket.emit('error', { mensaje: 'El texto no puede estar vacío' });
//       return;
//     }

//     // Posición con colisión
//     let nuevaX = x || 50;
//     let nuevaY = y || 50;
    
//     // Verificar colisión
//     let colision = notas.some(n => 
//       Math.abs(n.x - nuevaX) < TAMANO_NOTA - 30 && 
//       Math.abs(n.y - nuevaY) < TAMANO_NOTA - 30
//     );
    
//     if (colision) {
//       let intentos = 0;
//       do {
//         nuevaX = MARGEN + Math.random() * (TABLERO_ANCHO - MARGEN * 2 - TAMANO_NOTA);
//         nuevaY = MARGEN + Math.random() * (TABLERO_ALTO - MARGEN * 2 - TAMANO_NOTA);
//         colision = notas.some(n => 
//           Math.abs(n.x - nuevaX) < TAMANO_NOTA - 30 && 
//           Math.abs(n.y - nuevaY) < TAMANO_NOTA - 30
//         );
//         intentos++;
//       } while (colision && intentos < 50);
//     }

//     const nuevaNota = {
//       id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
//       texto: texto.trim(),
//       color: color || '#FFD700',
//       fuente: fuente || 'Arial, sans-serif',
//       colorTexto: colorTexto || '#000000',
//       censurada: false,
//       editado: false,
//       x: Math.max(MARGEN, Math.min(TABLERO_ANCHO - TAMANO_NOTA - MARGEN, nuevaX)),
//       y: Math.max(MARGEN, Math.min(TABLERO_ALTO - TAMANO_NOTA - MARGEN, nuevaY)),
//       userId: userId || socket.id,
//       timestamp: new Date().toISOString()
//     };

//     if (contieneGroseria(texto)) {
//       nuevaNota.texto = filtrarGroserias(texto);
//       nuevaNota.censurada = true;
//     }

//     notas.push(nuevaNota);
//     io.emit('nota-agregada', nuevaNota);
//   });

//   socket.on('mover-nota', ({ id, x, y, userId }) => {
//     const nota = notas.find(n => n.id === id);
//     if (!nota) return;
//     if (nota.userId !== userId) {
//       socket.emit('error', { mensaje: 'No puedes mover notas de otros' });
//       return;
//     }

//     const xLimitada = Math.max(MARGEN, Math.min(TABLERO_ANCHO - TAMANO_NOTA - MARGEN, x));
//     const yLimitada = Math.max(MARGEN, Math.min(TABLERO_ALTO - TAMANO_NOTA - MARGEN, y));

//     nota.x = xLimitada;
//     nota.y = yLimitada;
//     io.emit('nota-movida', { id, x: xLimitada, y: yLimitada });
//   });

//   socket.on('editar-nota', ({ id, texto, color, fuente, colorTexto, userId }) => {
//     const notaIndex = notas.findIndex(n => n.id === id);
//     if (notaIndex === -1) return;
//     if (notas[notaIndex].userId !== userId) {
//       socket.emit('error', { mensaje: 'No puedes editar notas de otros' });
//       return;
//     }
    
//     if (!texto || texto.trim() === '') {
//       socket.emit('error', { mensaje: 'El texto no puede estar vacío' });
//       return;
//     }
    
//     let textoEditado = texto.trim();
//     let censurada = notas[notaIndex].censurada;
    
//     if (contieneGroseria(textoEditado)) {
//       textoEditado = filtrarGroserias(textoEditado);
//       censurada = true;
//     }
    
//     notas[notaIndex].texto = textoEditado;
//     notas[notaIndex].color = color;
//     notas[notaIndex].fuente = fuente;
//     notas[notaIndex].colorTexto = colorTexto;
//     notas[notaIndex].censurada = censurada;
//     notas[notaIndex].editado = true;
    
//     io.emit('nota-editada', { 
//       id, 
//       texto: textoEditado, 
//       color, 
//       fuente, 
//       colorTexto,
//       censurada,
//       editado: true
//     });
//   });

//   socket.on('disconnect', () => {
//     console.log('👋 Usuario desconectado:', socket.id);
//   });
// });

// const PORT = process.env.PORT || 5001;
// server.listen(PORT, () => {
//   console.log(`🔥Servidor corriendo en http://localhost:${PORT}`);
// });
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: ["*"],
    methods: ["GET", "POST"]
  }
});

// LISTA DE GROSERÍAS
const groserias = [
  'puta', 'puto', 'putas', 'putos', 'mierda', 'mierdas',
  'idiota', 'idiotas', 'imbecil', 'imbécil', 'imbeciles', 'imbéciles',
  'estupido', 'estúpido', 'estupida', 'estúpida', 'estupidos', 'estúpidos',
  'pendejo', 'pendeja', 'pendejos', 'pendejas',
  'cabron', 'cabrón', 'cabrona', 'cabrones',
  'hijueputa', 'hijueputas', 'hp', 'hpta', 'hpts',
  'gonorrea', 'gonorreas', 'marica', 'marico', 'maricas', 'maricos',
  'malparido', 'malparida', 'malparidos', 'malparidas',
  'caremonda', 'careverga', 'carechimba', 'careculo',
  'cacorro', 'cacorra', 'lambon', 'lambón', 'lamberica',
  'mk', 'mka', 'mrk', 'marik', 'marik4', 'pirobo', 'piroba', 'perra', 'perro',
  'chinga', 'chingar', 'chingado', 'chingada', 'chingados', 'chingadas',
  'pinche', 'culero', 'culera', 'verga', 'vergas',
  'no mames', 'nomames', 'mamon', 'mamón', 'pendejada',
  'gilipollas', 'gilipolla', 'capullo', 'cabronazo',
  'coño', 'hostia', 'joder', 'subnormal',
  'boludo', 'boluda', 'pelotudo', 'pelotuda', 'forro',
  'la concha', 'conchudo', 'conchuda',
  'weon', 'weona', 'huevon', 'huevón', 'huevona',
  'culiao', 'culiada', 'culiado',
  'culo', 'culo roto', 'vergazo', 'picha', 'pene', 'pito', 'teta', 'tetas',
  'animal', 'bruto', 'burro', 'bestia',
  'loco', 'loca', 'payaso', 'payasa',
  'baboso', 'babosa', 'bobo', 'boba',
  'tarado', 'tarada', 'retrasado', 'retrasada',
  'infeliz', 'fracasado', 'fracasada',
  'basura', 'escoria',
  'pta', 'ptm', 'hdp', 'hdputa', 'hpq',
  'ctm', 'ctmre', 'qlo', 'qliao',
  'vrg', 'vrga', 'mrd', 'mierd',
  'gonorre4', 'hijuemadre', 'malp', 'mlp',
  'idiot', 'imbcl', 'estpd'
];

const filtrarGroserias = (texto) => {
  let textoFiltrado = texto;
  groserias.forEach(palabra => {
    const regex = new RegExp('\\b' + palabra + '\\b', 'gi');
    textoFiltrado = textoFiltrado.replace(regex, '****');
  });
  return textoFiltrado;
};

const contieneGroseria = (texto) => {
  return groserias.some(palabra =>
    texto.toLowerCase().includes(palabra.toLowerCase())
  );
};

let notas = [];
const TAMANO_NOTA = 180;
const TABLERO_ANCHO = 3000;
const TABLERO_ALTO = 2000;
const MARGEN = 15;

io.on('connection', (socket) => {
  console.log('👤 Usuario conectado:', socket.id);
  
  socket.emit('notas-iniciales', notas);

  socket.on('nueva-nota', (data) => {
    const { texto, color, fuente, colorTexto, userId, x, y } = data;
    
    if (!texto || texto.trim() === '') {
      socket.emit('error', { mensaje: 'El texto no puede estar vacío' });
      return;
    }

    let nuevaX = x || 50;
    let nuevaY = y || 50;
    
    let colision = notas.some(n => 
      Math.abs(n.x - nuevaX) < TAMANO_NOTA - 30 && 
      Math.abs(n.y - nuevaY) < TAMANO_NOTA - 30
    );
    
    if (colision) {
      let intentos = 0;
      do {
        nuevaX = MARGEN + Math.random() * (TABLERO_ANCHO - MARGEN * 2 - TAMANO_NOTA);
        nuevaY = MARGEN + Math.random() * (TABLERO_ALTO - MARGEN * 2 - TAMANO_NOTA);
        colision = notas.some(n => 
          Math.abs(n.x - nuevaX) < TAMANO_NOTA - 30 && 
          Math.abs(n.y - nuevaY) < TAMANO_NOTA - 30
        );
        intentos++;
      } while (colision && intentos < 50);
    }

    const nuevaNota = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      texto: texto.trim(),
      color: color || '#FFD700',
      fuente: fuente || 'Arial, sans-serif',
      colorTexto: colorTexto || '#000000',
      censurada: false,
      editado: false,
      reacciones: {},
      x: Math.max(MARGEN, Math.min(TABLERO_ANCHO - TAMANO_NOTA - MARGEN, nuevaX)),
      y: Math.max(MARGEN, Math.min(TABLERO_ALTO - TAMANO_NOTA - MARGEN, nuevaY)),
      userId: userId || socket.id,
      timestamp: new Date().toISOString()
    };

    if (contieneGroseria(texto)) {
      nuevaNota.texto = filtrarGroserias(texto);
      nuevaNota.censurada = true;
    }

    notas.push(nuevaNota);
    io.emit('nota-agregada', nuevaNota);
  });

  socket.on('mover-nota', ({ id, x, y, userId }) => {
    const nota = notas.find(n => n.id === id);
    if (!nota) return;
    if (nota.userId !== userId) {
      socket.emit('error', { mensaje: 'No puedes mover notas de otros' });
      return;
    }

    const xLimitada = Math.max(MARGEN, Math.min(TABLERO_ANCHO - TAMANO_NOTA - MARGEN, x));
    const yLimitada = Math.max(MARGEN, Math.min(TABLERO_ALTO - TAMANO_NOTA - MARGEN, y));

    nota.x = xLimitada;
    nota.y = yLimitada;
    io.emit('nota-movida', { id, x: xLimitada, y: yLimitada });
  });

  socket.on('editar-nota', ({ id, texto, color, fuente, colorTexto, userId }) => {
    const notaIndex = notas.findIndex(n => n.id === id);
    if (notaIndex === -1) return;
    if (notas[notaIndex].userId !== userId) {
      socket.emit('error', { mensaje: 'No puedes editar notas de otros' });
      return;
    }
    
    if (!texto || texto.trim() === '') {
      socket.emit('error', { mensaje: 'El texto no puede estar vacío' });
      return;
    }
    
    let textoEditado = texto.trim();
    let censurada = notas[notaIndex].censurada;
    
    if (contieneGroseria(textoEditado)) {
      textoEditado = filtrarGroserias(textoEditado);
      censurada = true;
    }
    
    notas[notaIndex].texto = textoEditado;
    notas[notaIndex].color = color;
    notas[notaIndex].fuente = fuente;
    notas[notaIndex].colorTexto = colorTexto;
    notas[notaIndex].censurada = censurada;
    notas[notaIndex].editado = true;
    
    io.emit('nota-editada', { 
      id, 
      texto: textoEditado, 
      color, 
      fuente, 
      colorTexto,
      censurada,
      editado: true
    });
  });

  // ===== REACCIONES =====
  socket.on('reaccionar-nota', ({ id, reaccion, userId }) => {
    const notaIndex = notas.findIndex(n => n.id === id);
    if (notaIndex === -1) return;

    const nota = notas[notaIndex];
    
    if (!nota.reacciones) {
      nota.reacciones = {};
    }
    
    if (!nota.reacciones[reaccion]) {
      nota.reacciones[reaccion] = [];
    }
    
    const yaReacciono = nota.reacciones[reaccion].includes(userId);
    
    if (yaReacciono) {
      nota.reacciones[reaccion] = nota.reacciones[reaccion].filter(id => id !== userId);
      if (nota.reacciones[reaccion].length === 0) {
        delete nota.reacciones[reaccion];
      }
    } else {
      nota.reacciones[reaccion].push(userId);
    }
    
    io.emit('nota-reaccionada', { 
      id, 
      reacciones: nota.reacciones 
    });
  });

  socket.on('disconnect', () => {
    console.log('👋 Usuario desconectado:', socket.id);
  });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`🔥 Servidor corriendo en http://localhost:${PORT}`);
});