export const getStatusVariant = (status) =>
  status === "Tersedia" ? "success" : "danger";

export const formatDurasi = (menit) => {
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return jam > 0 ? `${jam}j ${sisa}m` : `${sisa}m`;
};

export const getFilmById = (films, id) =>
  films.find((item) => item.id === String(id)) ?? null;

export const getUniqueGenres = (films) =>
  [...new Set(films.map((item) => item.genre))].sort();
