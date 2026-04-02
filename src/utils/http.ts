export function toPagination(page?: string, limit?: string) {
  const parsedPage = Number(page ?? 1);
  const parsedLimit = Number(limit ?? 10);

  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const pageSize = Number.isFinite(parsedLimit) && parsedLimit > 0 && parsedLimit <= 100 ? parsedLimit : 10;

  return {
    currentPage,
    pageSize,
    skip: (currentPage - 1) * pageSize
  };
}
