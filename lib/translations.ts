import type { Lang, Translations } from '@/types/menu'

export type { Lang }

export const LANGUAGES: { code: Lang; flag: string; label: string; short: string }[] = [
  { code: 'es', flag: '🇪🇸', label: 'Español', short: 'ES' },
  { code: 'en', flag: '🇬🇧', label: 'English', short: 'EN' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch', short: 'DE' },
  { code: 'pt', flag: '🇵🇹', label: 'Português', short: 'PT' },
  { code: 'fr', flag: '🇫🇷', label: 'Français', short: 'FR' },
]

/** Formato regional de fechas y precios para cada idioma. */
export const LOCALES: Record<Lang, string> = {
  es: 'es-ES',
  en: 'en-GB',
  de: 'de-DE',
  pt: 'pt-PT',
  fr: 'fr-FR',
}

export const isLang = (v: unknown): v is Lang =>
  typeof v === 'string' && LANGUAGES.some((l) => l.code === v)

/** Idiomas traducibles (todos menos el base español). Para los formularios del admin. */
export const I18N_LANGS = LANGUAGES.filter((l) => l.code !== 'es') as {
  code: Exclude<Lang, 'es'>
  flag: string
  label: string
}[]

/* ─── UI strings ─── */
const ui: Record<Lang, Record<string, string>> = {
  es: {
    welcomeTo: 'Bienvenido a',
    tapas: 'Tapas',
    media: 'Media ración',
    allergens: 'Alérgenos',
    wines: 'Vinos',
    ask: 'Consultar',
    onlyMedia: 'Hoy solo servimos la carta de medias raciones.',
    goMedia: 'Ver medias raciones',
    wine: 'Vino',
    glass: 'Copa',
    bottle: 'Botella',
    allergenInfo: 'Leyenda de alérgenos',
    allergenLegend: 'Estos son los iconos que verás junto a cada plato.',
    updated: 'Carta actualizada',
    selectLang: 'Idioma',
    tapasSub: 'Para picar y compartir',
    mediaSub: 'Raciones para compartir',
    winesSub: 'Nuestra selección de vinos',
    allergensSub: 'Alérgenos de cada plato',
    askAllergens: 'Consulta los alérgenos con nuestro personal',
    allergyNotice: '¿Tienes alguna alergia o intolerancia? Avísanos y te ayudamos.',
    vatIncluded: 'Precios con IVA incluido',
    madeBy: 'Carta digital hecha por Monty Web',
    wantOne: '¿Quieres una para tu negocio?',
    reviewTitle: '¿Qué te ha parecido?',
    reviewText: 'Cuéntalo en Google, sea bueno o malo: leemos todas las reseñas y a otros les ayuda a elegir.',
    reviewBtn: 'Déjanos tu reseña en Google',
    backToTop: 'Volver arriba',
    close: 'Cerrar',
    minPeople: 'Mínimo {n} personas',
    lastOrder: 'Pedidos hasta las {t}',
    filterBtn: '¿Alguna alergia?',
    filterTitle: '¿Qué no puedes comer?',
    filterHint: 'Quitamos de la carta los platos que lo llevan.',
    filterShow: 'Enséñame lo que puedo comer',
    filterClear: 'Quitar filtro',
    filterActive: 'Sin:',
    filterHidden: '{n} platos ocultos por el filtro',
    filterNote: 'Algunos platos pueden contener trazas. Confírmalo siempre con nuestro personal.',
    featured: 'Recomendación de la casa',
    seePhoto: 'Ver foto',
    perPerson: '/ pers.',
  },
  en: {
    welcomeTo: 'Welcome to',
    tapas: 'Tapas',
    media: 'Half portion',
    allergens: 'Allergens',
    wines: 'Wines',
    ask: 'Ask us',
    onlyMedia: 'Today we are only serving the half-portion menu.',
    goMedia: 'See half portions',
    wine: 'Wine',
    glass: 'Glass',
    bottle: 'Bottle',
    allergenInfo: 'Allergen key',
    allergenLegend: 'These are the icons you will see next to each dish.',
    updated: 'Menu updated',
    selectLang: 'Language',
    tapasSub: 'Small plates to share',
    mediaSub: 'Portions to share',
    winesSub: 'Our wine selection',
    allergensSub: 'Allergens in each dish',
    askAllergens: 'Please ask our staff about allergens',
    allergyNotice: 'Any allergies or intolerances? Let us know and we will help.',
    vatIncluded: 'Prices include VAT',
    madeBy: 'Digital menu by Monty Web',
    wantOne: 'Want one for your business?',
    reviewTitle: 'How was everything?',
    reviewText: 'Tell others on Google, good or bad: we read every review and it helps people choose.',
    reviewBtn: 'Leave us a Google review',
    backToTop: 'Back to top',
    close: 'Close',
    minPeople: 'Minimum {n} people',
    lastOrder: 'Orders until {t}',
    filterBtn: 'Any allergies?',
    filterTitle: "What can't you eat?",
    filterHint: "We'll hide the dishes that contain it.",
    filterShow: 'Show me what I can eat',
    filterClear: 'Clear filter',
    filterActive: 'Without:',
    filterHidden: '{n} dishes hidden by the filter',
    filterNote: 'Some dishes may contain traces. Always check with our staff.',
    featured: 'House recommendations',
    seePhoto: 'See photo',
    perPerson: '/ person',
  },
  de: {
    welcomeTo: 'Willkommen bei',
    tapas: 'Tapas',
    media: 'Halbe Portion',
    allergens: 'Allergene',
    wines: 'Weine',
    ask: 'Auf Anfrage',
    onlyMedia: 'Heute servieren wir nur halbe Portionen.',
    goMedia: 'Halbe Portionen ansehen',
    wine: 'Wein',
    glass: 'Glas',
    bottle: 'Flasche',
    allergenInfo: 'Allergen-Legende',
    allergenLegend: 'Diese Symbole finden Sie neben jedem Gericht.',
    updated: 'Karte aktualisiert',
    selectLang: 'Sprache',
    tapasSub: 'Kleine Gerichte zum Teilen',
    mediaSub: 'Portionen zum Teilen',
    winesSub: 'Unsere Weinauswahl',
    allergensSub: 'Allergene in jedem Gericht',
    askAllergens: 'Fragen Sie unser Personal nach Allergenen',
    allergyNotice: 'Allergien oder Unverträglichkeiten? Sagen Sie uns Bescheid, wir helfen gern.',
    vatIncluded: 'Preise inkl. MwSt.',
    madeBy: 'Digitale Speisekarte von Monty Web',
    wantOne: 'Möchten Sie eine für Ihr Geschäft?',
    reviewTitle: 'Wie war Ihr Besuch?',
    reviewText: 'Schreiben Sie es auf Google, ob gut oder schlecht: Wir lesen jede Bewertung, und sie hilft anderen bei der Wahl.',
    reviewBtn: 'Bewerten Sie uns auf Google',
    backToTop: 'Nach oben',
    close: 'Schließen',
    minPeople: 'Mindestens {n} Personen',
    lastOrder: 'Bestellungen bis {t} Uhr',
    filterBtn: 'Haben Sie Allergien?',
    filterTitle: 'Was dürfen Sie nicht essen?',
    filterHint: 'Wir blenden die Gerichte aus, die es enthalten.',
    filterShow: 'Zeigen Sie mir, was ich essen kann',
    filterClear: 'Filter entfernen',
    filterActive: 'Ohne:',
    filterHidden: '{n} Gerichte durch den Filter ausgeblendet',
    filterNote: 'Einige Gerichte können Spuren enthalten. Bitte fragen Sie immer unser Personal.',
    featured: 'Empfehlungen des Hauses',
    seePhoto: 'Foto ansehen',
    perPerson: '/ Person',
  },
  pt: {
    welcomeTo: 'Bem-vindo ao',
    tapas: 'Tapas',
    media: 'Meia dose',
    allergens: 'Alergénios',
    wines: 'Vinhos',
    ask: 'Consultar',
    onlyMedia: 'Hoje só servimos o menu de meias doses.',
    goMedia: 'Ver meias doses',
    wine: 'Vinho',
    glass: 'Copo',
    bottle: 'Garrafa',
    allergenInfo: 'Legenda de alergénios',
    allergenLegend: 'Estes são os ícones que verá junto a cada prato.',
    updated: 'Carta atualizada',
    selectLang: 'Idioma',
    tapasSub: 'Petiscos para partilhar',
    mediaSub: 'Doses para partilhar',
    winesSub: 'A nossa seleção de vinhos',
    allergensSub: 'Alergénios de cada prato',
    askAllergens: 'Pergunte ao nosso pessoal pelos alergénios',
    allergyNotice: 'Tem alguma alergia ou intolerância? Avise-nos e ajudamos.',
    vatIncluded: 'Preços com IVA incluído',
    madeBy: 'Carta digital feita pela Monty Web',
    wantOne: 'Quer uma para o seu negócio?',
    reviewTitle: 'O que achou?',
    reviewText: 'Conte no Google, seja bom ou mau: lemos todas as opiniões e ajudam outros a escolher.',
    reviewBtn: 'Deixe-nos a sua opinião no Google',
    backToTop: 'Voltar ao topo',
    close: 'Fechar',
    minPeople: 'Mínimo {n} pessoas',
    lastOrder: 'Pedidos até às {t}',
    filterBtn: 'Alguma alergia?',
    filterTitle: 'O que não pode comer?',
    filterHint: 'Escondemos os pratos que o contêm.',
    filterShow: 'Mostre-me o que posso comer',
    filterClear: 'Remover filtro',
    filterActive: 'Sem:',
    filterHidden: '{n} pratos ocultos pelo filtro',
    filterNote: 'Alguns pratos podem conter vestígios. Confirme sempre com o nosso pessoal.',
    featured: 'Sugestões da casa',
    seePhoto: 'Ver foto',
    perPerson: '/ pessoa',
  },
  fr: {
    welcomeTo: 'Bienvenue chez',
    tapas: 'Tapas',
    media: 'Demi-portion',
    allergens: 'Allergènes',
    wines: 'Vins',
    ask: 'Sur demande',
    onlyMedia: "Aujourd'hui, nous servons uniquement les demi-portions.",
    goMedia: 'Voir les demi-portions',
    wine: 'Vin',
    glass: 'Verre',
    bottle: 'Bouteille',
    allergenInfo: 'Légende des allergènes',
    allergenLegend: 'Voici les icônes affichées à côté de chaque plat.',
    updated: 'Carte mise à jour',
    selectLang: 'Langue',
    tapasSub: 'Petites assiettes à partager',
    mediaSub: 'Portions à partager',
    winesSub: 'Notre sélection de vins',
    allergensSub: 'Allergènes de chaque plat',
    askAllergens: 'Renseignez-vous auprès de notre personnel sur les allergènes',
    allergyNotice: 'Une allergie ou une intolérance ? Prévenez-nous, nous vous aiderons.',
    vatIncluded: 'Prix TTC',
    madeBy: 'Carte digitale réalisée par Monty Web',
    wantOne: 'Vous en voulez une pour votre établissement ?',
    reviewTitle: "Qu'en avez-vous pensé ?",
    reviewText: 'Dites-le sur Google, en bien ou en mal : nous lisons tous les avis et ils aident les autres à choisir.',
    reviewBtn: 'Laissez-nous un avis sur Google',
    backToTop: 'Haut de page',
    close: 'Fermer',
    minPeople: 'Minimum {n} personnes',
    lastOrder: "Commandes jusqu'à {t}",
    filterBtn: 'Une allergie ?',
    filterTitle: 'Que ne pouvez-vous pas manger ?',
    filterHint: 'Nous masquons les plats qui en contiennent.',
    filterShow: 'Montrez-moi ce que je peux manger',
    filterClear: 'Retirer le filtre',
    filterActive: 'Sans :',
    filterHidden: '{n} plats masqués par le filtre',
    filterNote: 'Certains plats peuvent contenir des traces. Vérifiez toujours avec notre personnel.',
    featured: 'Suggestions de la maison',
    seePhoto: 'Voir la photo',
    perPerson: '/ pers.',
  },
}

/* ─── Etiquetas de alérgenos traducidas ─── */
const allergenLabels: Record<string, Record<Lang, string>> = {
  gluten:          { es: 'Gluten',            en: 'Gluten',       de: 'Gluten',         pt: 'Glúten',          fr: 'Gluten' },
  huevo:           { es: 'Huevo',             en: 'Egg',          de: 'Ei',             pt: 'Ovo',             fr: 'Œuf' },
  lacteo:          { es: 'Lácteos',           en: 'Dairy',        de: 'Milch',          pt: 'Lácteos',         fr: 'Lait' },
  mostaza:         { es: 'Mostaza',           en: 'Mustard',      de: 'Senf',           pt: 'Mostarda',        fr: 'Moutarde' },
  soja:            { es: 'Soja',              en: 'Soy',          de: 'Soja',           pt: 'Soja',            fr: 'Soja' },
  sulfitos:        { es: 'Sulfitos',          en: 'Sulphites',    de: 'Sulfite',        pt: 'Sulfitos',        fr: 'Sulfites' },
  apio:            { es: 'Apio',              en: 'Celery',       de: 'Sellerie',       pt: 'Aipo',            fr: 'Céleri' },
  cacahuetes:      { es: 'Cacahuetes',        en: 'Peanuts',      de: 'Erdnüsse',       pt: 'Amendoins',       fr: 'Arachides' },
  crustaceo:       { es: 'Crustáceos',        en: 'Crustaceans',  de: 'Krebstiere',     pt: 'Crustáceos',      fr: 'Crustacés' },
  pescado:         { es: 'Pescado',           en: 'Fish',         de: 'Fisch',          pt: 'Peixe',           fr: 'Poisson' },
  sesamo:          { es: 'Sésamo',            en: 'Sesame',       de: 'Sesam',          pt: 'Sésamo',          fr: 'Sésame' },
  'fruto-cascara': { es: 'Frutos de cáscara', en: 'Tree nuts',    de: 'Schalenfrüchte', pt: 'Frutos de casca', fr: 'Fruits à coque' },
  molusco:         { es: 'Moluscos',          en: 'Molluscs',     de: 'Weichtiere',     pt: 'Moluscos',        fr: 'Mollusques' },
}

/** Devuelve un texto de interfaz en el idioma dado (con fallback a español). */
export function t(lang: Lang, key: string): string {
  return ui[lang]?.[key] ?? ui.es[key] ?? key
}

/**
 * Traduce un nombre a partir de su texto base (español) y sus traducciones.
 * Si no hay traducción para el idioma, cae al texto base.
 */
export function tName(lang: Lang, base: string, i18n?: Translations): string {
  if (lang === 'es') return base
  const translated = i18n?.[lang]
  return translated && translated.trim() ? translated : base
}

/** Traducciones de las etiquetas de plato más habituales (si no se han escrito a mano). */
const TAG_I18N: Record<string, Translations> = {
  chacina: { en: 'Charcuterie', de: 'Aufschnitt', pt: 'Charcutaria', fr: 'Charcuterie' },
  nuevo: { en: 'New', de: 'Neu', pt: 'Novo', fr: 'Nouveau' },
  picante: { en: 'Spicy', de: 'Scharf', pt: 'Picante', fr: 'Épicé' },
  vegetariano: { en: 'Vegetarian', de: 'Vegetarisch', pt: 'Vegetariano', fr: 'Végétarien' },
  recomendado: { en: 'Recommended', de: 'Empfohlen', pt: 'Recomendado', fr: 'Recommandé' },
  'de temporada': { en: 'Seasonal', de: 'Saisonal', pt: 'Da época', fr: 'De saison' },
}

/** Etiqueta del plato traducida: la escrita a mano o, si no hay, la habitual. */
/** ¿Es una etiqueta que ya se traduce sola (Chacina, Nuevo, Picante…)? */
export const isKnownTag = (tag: string) => !!TAG_I18N[tag.trim().toLowerCase()]

export function tTag(lang: Lang, tag: string, i18n?: Translations): string {
  if (lang === 'es') return tag
  const own = i18n?.[lang]?.trim()
  return own || tName(lang, tag, TAG_I18N[tag.trim().toLowerCase()])
}

/** Etiqueta traducida de un alérgeno. */
export function tAllergen(lang: Lang, key: string): string {
  return allergenLabels[key]?.[lang] ?? allergenLabels[key]?.es ?? key
}

/** Precio con el formato del idioma (4,90 € · €4.90). */
export function fmtEUR(n: number, lang: Lang): string {
  return new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'EUR' }).format(n)
}

/** Idioma del navegador si lo tenemos; si no, español. */
export function detectBrowserLang(): Lang {
  if (typeof navigator === 'undefined') return 'es'
  const list = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const raw of list) {
    const code = raw?.slice(0, 2).toLowerCase()
    if (isLang(code)) return code
  }
  return 'es'
}
