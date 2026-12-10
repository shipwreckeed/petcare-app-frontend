export const cop = (n: number) => "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const rating = (n: number) => n.toFixed(1).replace(".", ",");
