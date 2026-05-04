export interface Watch {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  category: string;
  image: string;
  specs: string[];
}

export const WATCHES: Watch[] = [
  {
    id: "1",
    name: "Submariner Date",
    brand: "Rolex",
    price: 10250,
    description: "The reference among divers’ watches, the Submariner has been an emblem of the long-standing link between Rolex and the underwater world.",
    category: "Rolex",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1000",
    specs: ["41mm Steel Case", "Cerachrom Bezel", "300m Water Resistance"]
  },
  {
    id: "2",
    name: "Speedmaster Professional",
    brand: "Omega",
    price: 6400,
    description: "The Moonwatch is one of the world’s most iconic timepieces. Having been a part of all six moon landings, the legendary chronograph is an impressive representation of the brand’s adventurous pioneering spirit.",
    category: "Omega",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1000",
    specs: ["42mm Steel Case", "Manual Wind", "Hesalite Crystal"]
  },
  {
    id: "3",
    name: "Nautilus 5711/1R",
    brand: "Patek Philippe",
    price: 185000,
    description: "With its rounded octagonal bezel and ingenious porthole construction of its case, the Nautilus has been the embodiment of the elegant sports watch since 1976.",
    category: "Patek Philippe",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=1000",
    specs: ["40mm Rose Gold", "Self-winding", "120m Water Resistance"]
  },
  {
    id: "4",
    name: "Royal Oak Selfwinding",
    brand: "Audemars Piguet",
    price: 45000,
    description: "The Royal Oak surprised the watchmaking world when it was introduced in 1972. It became the first luxury sports watch in stainless steel.",
    category: "Audemars Piguet",
    image: "https://images.unsplash.com/photo-1594533055237-05c076d16a13?auto=format&fit=crop&q=80&w=1000",
    specs: ["41mm Steel Case", "Tapisserie Dial", "70h Power Reserve"]
  },
  {
    id: "5",
    name: "Tank Louis Cartier",
    brand: "Cartier",
    price: 13100,
    description: "The Tank Louis Cartier watch is the standard for all Tank watches. It represents the ultimate expression of the Tank spirit.",
    category: "Cartier",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000",
    specs: ["Rose Gold Case", "Leather Strap", "Manual Movement"]
  },
  {
    id: "6",
    name: "Daytona Platinum",
    brand: "Rolex",
    price: 75000,
    description: "The Cosmograph Daytona, introduced in 1963, was designed to meet the demands of professional racing drivers.",
    category: "Rolex",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1000",
    specs: ["40mm Platinum", "Ice Blue Dial"]
  },
  {
    id: "7",
    name: "Seamaster Diver 300M",
    brand: "Omega",
    price: 5200,
    description: "Since 1993, the Seamaster Professional Diver 300M has enjoyed a legendary following.",
    category: "Omega",
    image: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&q=80&w=1000",
    specs: ["42mm Steel Case", "Wave Dial", "Helium Escape Valve"]
  },
  {
    id: "8",
    name: "Aquanaut 5167A",
    brand: "Patek Philippe",
    price: 42000,
    description: "When it was launched in 1997, the Aquanaut created a sensation. It was young, modern and unexpected.",
    category: "Patek Philippe",
    image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=1000",
    specs: ["40mm Steel Case", "Tropical Strap"]
  },
  {
    id: "9",
    name: "Royal Oak Offshore",
    brand: "Audemars Piguet",
    price: 33500,
    description: "The Royal Oak Offshore has been defying established conventions since 1993, giving an ever more sporty and masculine look to the icon.",
    category: "Audemars Piguet",
    image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&q=80&w=1000",
    specs: ["43mm Titanium", "Flyback Chronograph"]
  },
  {
    id: "10",
    name: "Santos de Cartier",
    brand: "Cartier",
    price: 7750,
    description: "The Santos watch was created in 1904 by Louis Cartier for his friend Alberto Santos Dumont.",
    category: "Cartier",
    image: "https://images.unsplash.com/photo-1508057198894-247b2355adea?auto=format&fit=crop&q=80&w=1000",
    specs: ["Large Model", "Steel Case", "QuickSwitch System"]
  }
];

