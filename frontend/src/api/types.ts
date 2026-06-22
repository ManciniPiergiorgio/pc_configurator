export interface GPU {
  id: number;
  name: string;
  price: number;
  specs: {
    vram: string;
    pciVersion: string;
    [key: string]: unknown; // ⬅️ sostituisce ANY
  };
}
export interface Storage {
  id: number;
  name: string;
  price: number;
  specs: {
    type: string; // HDD / SSD
    speed: string; // 7200 rpm, 3500 MB/s, ecc.
    capacity: string; // 4 TB, 1 TB, ecc.
    interface: string; // SATA III, NVMe
    formFactor: string; // 3.5 inch, 2.5 inch, M.2
    [key: string]: unknown;
  };
}
export interface PSU {
  id: number;
  name: string;
  price: number;
  specs: {
    wattage: string; // es: "750W"
    formFactor: string; // ATX, SFX, SFX-L
    connector: string; // 8-pin, 12VHPWR
    efficiency: string; // Bronze, Gold, Platinum
    [key: string]: unknown;
  };
}
