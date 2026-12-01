/* Configuración pública del concurso de fotografía.
   Estas claves son públicas por diseño: pueden estar en la página.
   NUNCA pongas aquí la clave secreta ni la service_role de Supabase. */
window.EMBS_CONFIG = {
  supabaseUrl: "https://wywloklnfhepzozigoqq.supabase.co",
  supabaseKey: "sb_publishable_EZkedajPE-Z9yu7Q7qNFyQ_DlPYwfQo",
  turnstileSiteKey: "0x4AAAAAAGMr9N3dMXIPnkS4",
  bucket: "contest",
  // Sin fecha límite (null). Para cerrar el concurso, pon una fecha como
  // "2026-12-15T23:59:59-05:00" y cambia también contest_open() en Supabase.
  closesAt: null
};
