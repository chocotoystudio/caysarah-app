-- Ruta de cada viaje (puntos simplificados + millas, duración y velocidades), importada de GPX o del GPS del Victron
alter table public.viajes add column if not exists ruta jsonb;
