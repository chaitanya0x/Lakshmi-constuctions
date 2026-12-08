import { PortfolioCategory, PortfolioProject } from '../data/studioData';

export function filterPortfolioItems(
  projects: PortfolioProject[],
  category: PortfolioCategory,
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentPortfolioIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev',
): number {
  if (total <= 0) {
    return -1;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}
