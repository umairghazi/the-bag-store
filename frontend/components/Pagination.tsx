'use client';

import Link from 'next/link';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  onPageChange?: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, basePath, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const handleClick = (page: number, e: React.MouseEvent) => {
    if (onPageChange) {
      e.preventDefault();
      onPageChange(page);
    }
  };

  return (
    <ul className={styles.pagination}>
      {pages.map((page) => (
        <li key={page} className={currentPage === page ? styles.active : ''}>
          {onPageChange ? (
            <a href="#" onClick={(e) => handleClick(page, e)}>
              {page}
            </a>
          ) : (
            <Link href={`${basePath}?page=${page}`}>{page}</Link>
          )}
        </li>
      ))}
    </ul>
  );
}
