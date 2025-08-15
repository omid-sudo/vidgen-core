export interface PaginationParams {
  page: number;
  pageSize: number;
  offset: number;
}

export function parsePagination(
  searchParams: URLSearchParams,
  defaultPageSize: number = 20
): PaginationParams {
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
  const pageSize = Math.min(100, Math.max(1,
    parseInt(searchParams.get("pageSize") || String(defaultPageSize))
  ));
  return { page, pageSize, offset: (page - 1) * pageSize };
}
