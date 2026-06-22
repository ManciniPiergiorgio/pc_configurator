export type CPU = {
  id: number;
  name: string;
  brand: string;
  price: number;
  familyId: number;
  specs: {
    cores: number;
    threads?: number;
    tdp?: number;
    baseClock?: number;
    boostClock?: number;
    socket: string;
  };
};
