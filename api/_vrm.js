// Convierte la instalación "extendida" de VRM en un resumen simple para la app.
const num = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);

export function resumir(inst) {
  const ext = inst.extended || [];
  const by = (code, inst0) => ext.find((e) => e.code === code && (inst0 === undefined || e.instance === inst0));
  const val = (code) => num((by(code) || {}).rawValue);
  const txt = (code) => { const e = by(code); return e ? e.textValue || e.formattedValue || null : null; };

  // Tanques: un registro por instancia
  const tanques = {};
  for (const e of ext) {
    if (e.dbusServiceType !== "tank" || e.instance === null || e.instance === undefined) continue;
    const t = (tanques[e.instance] ||= { instancia: e.instance });
    if (e.code === "tf") t.tipo = e.textValue || e.formattedValue;
    if (e.code === "tl") t.nivel = num(e.rawValue);
    if (e.code === "tr") t.litros = num(e.rawValue);
    if (e.code === "tcn" && e.rawValue) t.nombre = e.rawValue;
  }
  // Temperaturas con nombre
  const temps = {};
  for (const e of ext) {
    if (e.code === "tsT") (temps[e.instance] ||= {}).valor = num(e.rawValue);
    if (e.code === "tscn" && e.rawValue) (temps[e.instance] ||= {}).nombre = e.rawValue;
  }
  const red = val("from_to_grid") ?? val("ac_in");
  const agl = by("Agl");
  return {
    site: inst.idSite,
    nombre: inst.name,
    actualizado: inst.last_timestamp ? inst.last_timestamp * 1000 : null,
    soc: val("bs"),
    voltaje: val("bv"),
    corriente: val("bc"),
    estadoBateria: txt("bst"),
    estadoSistema: txt("ss"),
    consumo: val("consumption"),
    solar: val("solar_yield"),
    red,
    generador: val("generator"),
    sinMuelle: agl ? num(agl.rawValue) > 0 : null,
    alarmaBateriaBaja: by("ASoc") ? num(by("ASoc").rawValue) > 0 : null,
    alarmas: num(inst.num_alarms) || 0,
    tanques: Object.values(tanques).filter((t) => t.nivel !== null && t.nivel !== undefined || t.litros !== null && t.litros !== undefined),
    temperaturas: Object.values(temps).filter((t) => t.valor !== null && t.valor !== undefined),
  };
}
