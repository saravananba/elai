/** Sample delivery partners. In production these come from your delivery service. */
export type Partner = {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  plate: string;
  rating: number;
};

export const partners: Partner[] = [
  { id: 'p1', name: 'Karthik Selvam', phone: '+91 55501 00123', vehicle: 'Electric scooter', plate: 'TN 00 EV 0123' },
  { id: 'p2', name: 'Divya Raman', phone: '+91 55501 00456', vehicle: 'Scooter', plate: 'TN 00 AB 0456' },
  { id: 'p3', name: 'Imran Basha', phone: '+91 55501 00789', vehicle: 'Motorcycle', plate: 'TN 00 CD 0789' },
].map((p, i) => ({ ...p, rating: [4.8, 4.9, 4.7][i] }));

export const partnerById = (id: string) => partners.find((p) => p.id === id) ?? partners[0];
