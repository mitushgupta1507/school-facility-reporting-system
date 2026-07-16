import { useMemo, useState } from "react";

const usePagination = (
  data = [],
  itemsPerPage = 10
) => {
  const [currentPage, setCurrentPage] =
    useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(data.length / itemsPerPage)
  );

  const paginatedData = useMemo(() => {
    const start =
      (currentPage - 1) * itemsPerPage;

    const end = start + itemsPerPage;

    return data.slice(start, end);
  }, [
    data,
    currentPage,
    itemsPerPage,
  ]);

  const nextPage = () => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages)
    );
  };

  const previousPage = () => {
    setCurrentPage((prev) =>
      Math.max(prev - 1, 1)
    );
  };

  const goToPage = (page) => {
    if (
      page >= 1 &&
      page <= totalPages
    ) {
      setCurrentPage(page);
    }
  };

  const resetPagination = () => {
    setCurrentPage(1);
  };

  return {
    currentPage,
    totalPages,
    paginatedData,
    nextPage,
    previousPage,
    goToPage,
    resetPagination,
  };
};

export default usePagination;