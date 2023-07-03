export const getFormattedDate = (date: Date) => {
  return date.toISOString().slice(0, 10);
};

export const getDateMinusDate = (date: Date, days: number) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
};
