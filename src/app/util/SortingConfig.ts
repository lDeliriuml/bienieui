export class SortingConfig {
  public static selectSortDirection(direction: string): string {
    if (direction === 'asc')  return null;
    if (direction === 'desc') return 'asc';
    return 'desc';
  }
}
