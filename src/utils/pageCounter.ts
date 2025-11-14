export const pageCounter = (
  currentPage: number = 1,
  totalPages: number = 1
) => {
  const pagesToShow = new Set<number>();
  pagesToShow.add(1);
  pagesToShow.add(totalPages);

  pagesToShow.add(currentPage);

  if (currentPage > 1) {
    pagesToShow.add(currentPage - 1);
  }

  if (currentPage < totalPages) {
    pagesToShow.add(currentPage + 1);
  }

  if (currentPage === 1 && totalPages >= 3) {
    pagesToShow.add(3);
  }

  if (currentPage === totalPages && totalPages >= 3) {
    pagesToShow.add(totalPages - 2);
  }

  const sortedPages = Array.from(pagesToShow).sort((a, b) => a - b);

  const result: (number | "...")[] = [];
  let lastPage = 0;
  for (const page of sortedPages) {
    if (lastPage > 0 && page > lastPage + 1) {
      result.push("...");
    }
    result.push(page);
    lastPage = page;
  }

  return result;
};
