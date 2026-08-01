export function filterAndSortLions(lions, { part, search, sort }) {
  return lions
    .filter((lion) => {
      const isMatchPart = !part || part === 'all' || lion.role.toLowerCase() === part.toLowerCase();
      const isMatchSearch = !search || lion.name.toLowerCase().includes(search.toLowerCase());
      return isMatchPart && isMatchSearch;
    })
    .sort((a, b) => {
      if (sort === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0; // 'newest' 기본 순서
    });
}