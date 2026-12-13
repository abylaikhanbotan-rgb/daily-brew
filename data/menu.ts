export type Category = "Coffee" | "Tea" | "Bakery" | "Cold";

export interface MenuItem {
  id: number;
  name: string;
  category: Category;
  price: number;
  description: string;
  ingredients: string[];
  color: string;
}

export const categories: ("All" | Category)[] = ["All", "Coffee", "Tea", "Bakery", "Cold"];

export const menu: MenuItem[] = [
  { id: 1, name: "Flat White", category: "Coffee", price: 3.8, description: "Double ristretto with silky microfoam.", ingredients: ["Espresso", "Steamed whole milk"], color: "#5A3320" },
  { id: 2, name: "Cardamom Latte", category: "Coffee", price: 4.2, description: "Our house latte, spiced and slightly sweet.", ingredients: ["Espresso", "Milk", "Cardamom", "Honey"], color: "#8A5A35" },
  { id: 3, name: "Cortado", category: "Coffee", price: 3.4, description: "Equal parts espresso and warm milk.", ingredients: ["Espresso", "Warm milk"], color: "#6B4228" },
  { id: 4, name: "Pour-over Ethiopia", category: "Coffee", price: 4.6, description: "Floral and bright, brewed to order.", ingredients: ["Single-origin beans", "Filtered water"], color: "#3E2415" },
  { id: 5, name: "Masala Chai", category: "Tea", price: 3.6, description: "Black tea simmered with whole spices.", ingredients: ["Black tea", "Milk", "Ginger", "Clove", "Cinnamon"], color: "#A8743C" },
  { id: 6, name: "Sencha Green", category: "Tea", price: 3.2, description: "Grassy, clean and light.", ingredients: ["Sencha leaves", "Water"], color: "#5E7A5B" },
  { id: 7, name: "Chamomile Honey", category: "Tea", price: 3.3, description: "Calming evening cup.", ingredients: ["Chamomile", "Wild honey", "Lemon peel"], color: "#D8B24E" },
  { id: 8, name: "Butter Croissant", category: "Bakery", price: 2.9, description: "Baked every morning, 27 layers.", ingredients: ["Flour", "Butter", "Yeast", "Salt"], color: "#C98B3A" },
  { id: 9, name: "Cinnamon Roll", category: "Bakery", price: 3.7, description: "Soft, warm, with brown-sugar glaze.", ingredients: ["Flour", "Cinnamon", "Brown sugar", "Cream cheese"], color: "#9A5B30" },
  { id: 10, name: "Almond Cake Slice", category: "Bakery", price: 4.1, description: "Moist, gluten-free almond sponge.", ingredients: ["Almonds", "Eggs", "Orange zest", "Sugar"], color: "#E0B97A" },
  { id: 11, name: "Cold Brew", category: "Cold", price: 4.0, description: "Steeped for 18 hours, served over ice.", ingredients: ["Coarse coffee", "Cold water", "Ice"], color: "#2B1810" },
  { id: 12, name: "Iced Maple Latte", category: "Cold", price: 4.5, description: "Espresso, oat milk and real maple syrup.", ingredients: ["Espresso", "Oat milk", "Maple syrup", "Ice"], color: "#7A2E3A" },
];
