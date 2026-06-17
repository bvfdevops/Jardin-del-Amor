/* ============================================================
   CATÁLOGO — única fuente de productos del sitio.

   El catálogo se arma a partir del NOMBRE DE ARCHIVO de cada foto.
   Formato del archivo dentro de img/<categoria>/ :

       nombre-del-producto_precio.webp

     • nombre  → minúsculas y con guiones, sin tildes ni espacios
                 (en el sitio se muestra capitalizado: "Corona blanca")
     • _       → guion bajo: separa el nombre del precio
     • precio  → solo números, sin puntos ni $   (ej. 45000 → $45.000)
                 usa  _consultar  si el producto no tiene precio fijo

   PARA AGREGAR UN PRODUCTO:
     1) deja la foto en la carpeta de su categoría (img/...).
     2) agrega el nombre del archivo a la lista "archivos" de abajo.
   PARA QUITARLO: borra su línea de la lista (y la foto si quieres).

   Las 6 fotos de abajo son EJEMPLOS para ver el carrito funcionando.
   Reemplázalas por las reales del catálogo de WhatsApp.
   ============================================================ */
window.CATALOGO = [
  {
    id: 'condolencia',
    titulo: 'Condolencia',
    carpeta: 'img/condolencia/',
    desc: 'Arreglo de condolencias hecho a mano, con flores frescas, para acompañar y honrar.',
    // El precio sale del nombre del archivo. "nombre" es opcional: solo para que
    // se vea bonito cuando el archivo no trae guiones. REVISAR estos nombres.
    archivos: [
      { archivo: 'coronaconpedestal_35000.webp',  nombre: 'Corona con pedestal' },
      { archivo: 'coronasinpedestal_30000.webp',  nombre: 'Corona sin pedestal' },
      { archivo: 'coronasinpedestal_45000.webp',  nombre: 'Corona sin pedestal (grande)' },
      { archivo: 'coronacorazon_30000.webp',      nombre: 'Corona corazón' },
      { archivo: 'arrimo_28000.webp',             nombre: 'Arrimo floral' },
      { archivo: 'arrimo_40000.webp',             nombre: 'Arrimo floral (grande)' },
      { archivo: 'arrimo24rosas_72000.webp',      nombre: 'Arrimo 24 rosas' },
      { archivo: 'arrimo50rosas_140000.webp',     nombre: 'Arrimo 50 rosas' },
      { archivo: 'arbol_25000.webp',              nombre: 'Árbol floral' },
      { archivo: 'arbol_35000.webp',              nombre: 'Árbol floral (grande)' },
      { archivo: 'arbol2_25000.webp',             nombre: 'Árbol floral · modelo 2' },
      { archivo: 'arbol2_35000.webp',             nombre: 'Árbol floral · modelo 2 (grande)' },
      { archivo: 'canasto_10000.webp',            nombre: 'Canasto floral' },
      { archivo: 'canasto_15000.webp',            nombre: 'Canasto floral (grande)' },
      { archivo: 'canasto2_10000.webp',           nombre: 'Canasto floral · modelo 2' },
      { archivo: 'arreglocondolencia_18000.webp', nombre: 'Arreglo de condolencia' },
      { archivo: 'mallablanca_12000.webp',        nombre: 'Malla blanca' },
      { archivo: 'mallaamarilla_12000.webp',      nombre: 'Malla amarilla' },
      { archivo: 'mallaroja_12000.webp',          nombre: 'Malla roja' },
      { archivo: 'mallarosa_12000.webp',          nombre: 'Malla rosa' },
      { archivo: 'mallanaranja_18000.webp',       nombre: 'Malla naranja' }
    ]
  },
  {
    id: 'chocolates',
    titulo: 'Chocolates',
    carpeta: 'img/chocolates/',
    desc: 'Chocolates para regalar, ideales solos o sumados a un arreglo de flores.',
    archivos: [
      { archivo: 'chocolateferrerorocher_12000.webp', nombre: 'Chocolate Ferrero Rocher' },
      { archivo: 'chocolatecaramelo_35000.webp',      nombre: 'Chocolate caramelo' },
      { archivo: 'chocolatebelgianamargo_3500.webp',  nombre: 'Chocolate belga amargo' },
      { archivo: 'chocolateconavellana_3000.webp',    nombre: 'Chocolate con avellana' },
      { archivo: 'chocolateconcereza_3000.webp',      nombre: 'Chocolate con cereza' },
      { archivo: 'chocolate_3500.webp',               nombre: 'Chocolate' }
    ]
  },
  {
    id: 'peluches',
    titulo: 'Peluches',
    carpeta: 'img/peluches/',
    desc: 'Peluche suave para acompañar tu regalo y sacar una sonrisa.',
    archivos: [
      { archivo: 'peluchestich30cm_16000.webp', nombre: 'Peluche Stitch 30 cm' },
      { archivo: 'pelucheoso26cm_8000.webp',    nombre: 'Peluche oso 26 cm' },
      { archivo: 'pelucheoso22cm_6000.webp',    nombre: 'Peluche oso 22 cm' },
      { archivo: 'pelucheoso22cm2_6000.webp',   nombre: 'Peluche oso 22 cm · modelo 2' },
      { archivo: 'peluchechanchita_6000.webp',  nombre: 'Peluche chanchita' },
      { archivo: 'pelucheperrito_4990.webp',    nombre: 'Peluche perrito' }
    ]
  },
  {
    id: 'ramos-eternos',
    titulo: 'Ramos eternos',
    carpeta: 'img/ramos-eternos/',
    desc: 'Ramo eterno de flores preservadas que se conserva por mucho tiempo.',
    archivos: [
      { archivo: 'ramopinklovedeluxe_40000.webp', nombre: 'Ramo Pink Love Deluxe' },
      { archivo: 'corazonrojo_40000.webp',        nombre: 'Corazón rojo' },
      { archivo: 'ramorosado_30000.webp',         nombre: 'Ramo rosado' },
      { archivo: 'ramobuchon2_25000.webp',        nombre: 'Ramo buchón · modelo 2' },
      { archivo: 'ramobuchon_20000.webp',         nombre: 'Ramo buchón' },
      { archivo: 'amoreteddy_12000.webp',         nombre: 'Amor teddy' },
      { archivo: 'minibuchon_12000.webp',         nombre: 'Mini buchón' },
      { archivo: 'ramoeterno_12000.webp',         nombre: 'Ramo eterno' }
    ]
  },
  {
    id: 'otros',
    titulo: 'Otros productos',
    carpeta: 'img/otros/',
    desc: 'Arreglo floral hecho a mano. Personalízalo con nosotros por WhatsApp.',
    archivos: [
      { archivo: 'ramocoquet_70000.webp',            nombre: 'Ramo coquette' },
      { archivo: 'ramoeterna_65000.webp',            nombre: 'Ramo eterna' },
      { archivo: 'pinkdeluxe_50000.webp',            nombre: 'Pink Deluxe' },
      { archivo: 'rosasygirasoles_39990.webp',       nombre: 'Rosas y girasoles' },
      { archivo: 'prettyred_36000.webp',             nombre: 'Pretty Red' },
      { archivo: 'princesa_36000.webp',              nombre: 'Princesa' },
      { archivo: 'rosaspremiun_30000.webp',          nombre: 'Rosas premium' },
      { archivo: 'rosasred_30000.webp',              nombre: 'Rosas rojas' },
      { archivo: 'primaveral_25000.webp',            nombre: 'Primaveral' },
      { archivo: 'primaverarosa_25000.webp',         nombre: 'Primavera rosa' },
      { archivo: 'ramobicolor_24990.webp',           nombre: 'Ramo bicolor' },
      { archivo: 'packcumpleanos_24000.webp',        nombre: 'Pack cumpleaños' },
      { archivo: 'ramodeliliumsaeleccion_20000.webp', nombre: 'Ramo de lilium a elección' },
      { archivo: 'mallarojabig_18000.webp',          nombre: 'Malla roja (grande)' },
      { archivo: 'mallarosabig_18000.webp',          nombre: 'Malla rosa (grande)' },
      { archivo: 'primavera_18000.webp',             nombre: 'Primavera' },
      { archivo: 'center_15000.webp',                nombre: 'Centro de mesa' },
      { archivo: 'rosasconmaule_15000.webp',         nombre: 'Rosas con maule' },
      { archivo: 'girasoles_12000.webp',             nombre: 'Girasoles' },
      { archivo: 'girasoles2_12000.webp',            nombre: 'Girasoles · modelo 2' },
      { archivo: 'ramogerberas_10000.webp',          nombre: 'Ramo de gerberas' }
    ]
  }
];

// Número de WhatsApp de la florería (solo dígitos, con código país 56).
window.WHATSAPP = '56950306560';
