export interface PCComponent {
  id: number;
  name: string;
  price: number;
  specs: any;
  categoryId: number;
  familyId: number | null;
}
