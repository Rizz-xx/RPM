import { PaginationQueryDto } from '../dto/pagination-query.dto';

export function paginate(page: number, limit: number) {
  const currentPage = Math.max(page || 1, 1);
  const perPage = Math.max(limit || 10, 1);

  return {
    skip: (currentPage - 1) * perPage,
    take: perPage,
    page: currentPage,
    limit: perPage,
  };
}

export function buildQueryOptions(
  query: PaginationQueryDto,
  allowedSortFields: string[],
) {
  const { skip, take, page, limit } = paginate(
    query.page,
    query.limit,
  );

  const sortBy =
    query.sortBy && allowedSortFields.includes(query.sortBy)
      ? query.sortBy
      : 'created_at';

  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

  return {
    skip,
    take,
    page,
    limit,
    orderBy: {
      [sortBy]: sortOrder,
    },
  };
}