const App = (() => {
  const state = { products: [], cart: loadCart() };
  const FALLBACK_PRODUCTS = [{"id": 1, "name": "Non-Stick Fry Pan", "category": "Kitchen Essentials", "price": 54.78, "oldPrice": 70.75, "rating": 3.8, "stock": 26, "image": "https://picsum.photos/seed/home-1/600/600", "thumbnails": ["https://picsum.photos/seed/home-1-a/600/600", "https://picsum.photos/seed/home-1-b/600/600", "https://picsum.photos/seed/home-1-c/600/600"], "description": "Non-Stick Fry Pan designed for modern homes. Space-saving design with reliable daily performance.", "badge": "New"}, {"id": 2, "name": "Airtight Spice Jar Set", "category": "Kitchen Essentials", "price": 172.34, "oldPrice": 204.24, "rating": 4.4, "stock": 52, "image": "https://picsum.photos/seed/home-2/600/600", "thumbnails": ["https://picsum.photos/seed/home-2-a/600/600", "https://picsum.photos/seed/home-2-b/600/600", "https://picsum.photos/seed/home-2-c/600/600"], "description": "Airtight Spice Jar Set designed for modern homes. Space-saving design with reliable daily performance.", "badge": "Hot"}, {"id": 3, "name": "Bamboo Cutting Board", "category": "Kitchen Essentials", "price": 91.26, "oldPrice": 101.7, "rating": 4.5, "stock": 31, "image": "https://picsum.photos/seed/home-3/600/600", "thumbnails": ["https://picsum.photos/seed/home-3-a/600/600", "https://picsum.photos/seed/home-3-b/600/600", "https://picsum.photos/seed/home-3-c/600/600"], "description": "Bamboo Cutting Board designed for modern homes. Limited edition color with reliable daily performance.", "badge": "Sale"}, {"id": 4, "name": "Silicone Cooking Tool Kit", "category": "Kitchen Essentials", "price": 100.53, "oldPrice": 137.54, "rating": 4.7, "stock": 51, "image": "https://picsum.photos/seed/home-4/600/600", "thumbnails": ["https://picsum.photos/seed/home-4-a/600/600", "https://picsum.photos/seed/home-4-b/600/600", "https://picsum.photos/seed/home-4-c/600/600"], "description": "Silicone Cooking Tool Kit designed for modern homes. Bestseller choice with reliable daily performance.", "badge": "New"}, {"id": 5, "name": "Stainless Steel Cookware Pot", "category": "Kitchen Essentials", "price": 115.3, "oldPrice": 145.65, "rating": 4.5, "stock": 10, "image": "https://picsum.photos/seed/home-5/600/600", "thumbnails": ["https://picsum.photos/seed/home-5-a/600/600", "https://picsum.photos/seed/home-5-b/600/600", "https://picsum.photos/seed/home-5-c/600/600"], "description": "Stainless Steel Cookware Pot designed for modern homes. Limited edition color with reliable daily performance.", "badge": "Hot"}, {"id": 6, "name": "Compact Dish Drying Rack", "category": "Kitchen Essentials", "price": 28.85, "oldPrice": 45.68, "rating": 4.3, "stock": 38, "image": "https://picsum.photos/seed/home-6/600/600", "thumbnails": ["https://picsum.photos/seed/home-6-a/600/600", "https://picsum.photos/seed/home-6-b/600/600", "https://picsum.photos/seed/home-6-c/600/600"], "description": "Compact Dish Drying Rack designed for modern homes. Limited edition color with reliable daily performance.", "badge": "Sale"}, {"id": 7, "name": "Glass Food Container Set", "category": "Kitchen Essentials", "price": 116.76, "oldPrice": 155.86, "rating": 4.5, "stock": 69, "image": "https://picsum.photos/seed/home-7/600/600", "thumbnails": ["https://picsum.photos/seed/home-7-a/600/600", "https://picsum.photos/seed/home-7-b/600/600", "https://picsum.photos/seed/home-7-c/600/600"], "description": "Glass Food Container Set designed for modern homes. Lightweight and portable with reliable daily performance.", "badge": "New"}, {"id": 8, "name": "Digital Kitchen Scale", "category": "Kitchen Essentials", "price": 57.81, "oldPrice": 88.41, "rating": 4.1, "stock": 78, "image": "https://picsum.photos/seed/home-8/600/600", "thumbnails": ["https://picsum.photos/seed/home-8-a/600/600", "https://picsum.photos/seed/home-8-b/600/600", "https://picsum.photos/seed/home-8-c/600/600"], "description": "Digital Kitchen Scale designed for modern homes. Easy to clean with reliable daily performance.", "badge": "Hot"}, {"id": 9, "name": "Insulated Water Bottle", "category": "Kitchen Essentials", "price": 106.71, "oldPrice": 147.29, "rating": 4.8, "stock": 16, "image": "https://picsum.photos/seed/home-9/600/600", "thumbnails": ["https://picsum.photos/seed/home-9-a/600/600", "https://picsum.photos/seed/home-9-b/600/600", "https://picsum.photos/seed/home-9-c/600/600"], "description": "Insulated Water Bottle designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Sale"}, {"id": 10, "name": "Electric Kettle", "category": "Kitchen Essentials", "price": 200.98, "oldPrice": 260.86, "rating": 3.8, "stock": 60, "image": "https://picsum.photos/seed/home-10/600/600", "thumbnails": ["https://picsum.photos/seed/home-10-a/600/600", "https://picsum.photos/seed/home-10-b/600/600", "https://picsum.photos/seed/home-10-c/600/600"], "description": "Electric Kettle designed for modern homes. Limited edition color with reliable daily performance.", "badge": "New"}, {"id": 11, "name": "Quick-Dry Bath Towel", "category": "Bathroom Essentials", "price": 50.72, "oldPrice": 57.95, "rating": 4.1, "stock": 9, "image": "https://picsum.photos/seed/home-11/600/600", "thumbnails": ["https://picsum.photos/seed/home-11-a/600/600", "https://picsum.photos/seed/home-11-b/600/600", "https://picsum.photos/seed/home-11-c/600/600"], "description": "Quick-Dry Bath Towel designed for modern homes. Lightweight and portable with reliable daily performance.", "badge": "New"}, {"id": 12, "name": "Ceramic Soap Dispenser", "category": "Bathroom Essentials", "price": 23.07, "oldPrice": 31.22, "rating": 4.6, "stock": 81, "image": "https://picsum.photos/seed/home-12/600/600", "thumbnails": ["https://picsum.photos/seed/home-12-a/600/600", "https://picsum.photos/seed/home-12-b/600/600", "https://picsum.photos/seed/home-12-c/600/600"], "description": "Ceramic Soap Dispenser designed for modern homes. Lightweight and portable with reliable daily performance.", "badge": "Hot"}, {"id": 13, "name": "Anti-Fog Vanity Mirror", "category": "Bathroom Essentials", "price": 74.2, "oldPrice": 117.32, "rating": 4.5, "stock": 74, "image": "https://picsum.photos/seed/home-13/600/600", "thumbnails": ["https://picsum.photos/seed/home-13-a/600/600", "https://picsum.photos/seed/home-13-b/600/600", "https://picsum.photos/seed/home-13-c/600/600"], "description": "Anti-Fog Vanity Mirror designed for modern homes. Bestseller choice with reliable daily performance.", "badge": "Sale"}, {"id": 14, "name": "Toothbrush Holder Organizer", "category": "Bathroom Essentials", "price": 66.21, "oldPrice": 77.97, "rating": 4.6, "stock": 82, "image": "https://picsum.photos/seed/home-14/600/600", "thumbnails": ["https://picsum.photos/seed/home-14-a/600/600", "https://picsum.photos/seed/home-14-b/600/600", "https://picsum.photos/seed/home-14-c/600/600"], "description": "Toothbrush Holder Organizer designed for modern homes. Limited edition color with reliable daily performance.", "badge": "New"}, {"id": 15, "name": "Shower Caddy Rack", "category": "Bathroom Essentials", "price": 45.11, "oldPrice": 71.97, "rating": 5.0, "stock": 17, "image": "https://picsum.photos/seed/home-15/600/600", "thumbnails": ["https://picsum.photos/seed/home-15-a/600/600", "https://picsum.photos/seed/home-15-b/600/600", "https://picsum.photos/seed/home-15-c/600/600"], "description": "Shower Caddy Rack designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Hot"}, {"id": 16, "name": "Soft Cotton Bathrobe", "category": "Bathroom Essentials", "price": 194.28, "oldPrice": 286.54, "rating": 4.4, "stock": 62, "image": "https://picsum.photos/seed/home-16/600/600", "thumbnails": ["https://picsum.photos/seed/home-16-a/600/600", "https://picsum.photos/seed/home-16-b/600/600", "https://picsum.photos/seed/home-16-c/600/600"], "description": "Soft Cotton Bathrobe designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Sale"}, {"id": 17, "name": "Aroma Diffuser", "category": "Bathroom Essentials", "price": 40.45, "oldPrice": 47.3, "rating": 4.6, "stock": 28, "image": "https://picsum.photos/seed/home-17/600/600", "thumbnails": ["https://picsum.photos/seed/home-17-a/600/600", "https://picsum.photos/seed/home-17-b/600/600", "https://picsum.photos/seed/home-17-c/600/600"], "description": "Aroma Diffuser designed for modern homes. Premium build quality with reliable daily performance.", "badge": "New"}, {"id": 18, "name": "Waterproof Laundry Hamper", "category": "Bathroom Essentials", "price": 15.11, "oldPrice": 21.17, "rating": 4.2, "stock": 57, "image": "https://picsum.photos/seed/home-18/600/600", "thumbnails": ["https://picsum.photos/seed/home-18-a/600/600", "https://picsum.photos/seed/home-18-b/600/600", "https://picsum.photos/seed/home-18-c/600/600"], "description": "Waterproof Laundry Hamper designed for modern homes. Space-saving design with reliable daily performance.", "badge": "Hot"}, {"id": 19, "name": "Toilet Brush Set", "category": "Bathroom Essentials", "price": 161.44, "oldPrice": 184.89, "rating": 4.4, "stock": 28, "image": "https://picsum.photos/seed/home-19/600/600", "thumbnails": ["https://picsum.photos/seed/home-19-a/600/600", "https://picsum.photos/seed/home-19-b/600/600", "https://picsum.photos/seed/home-19-c/600/600"], "description": "Toilet Brush Set designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Sale"}, {"id": 20, "name": "Wall-Mounted Towel Bar", "category": "Bathroom Essentials", "price": 94.5, "oldPrice": 123.01, "rating": 4.1, "stock": 27, "image": "https://picsum.photos/seed/home-20/600/600", "thumbnails": ["https://picsum.photos/seed/home-20-a/600/600", "https://picsum.photos/seed/home-20-b/600/600", "https://picsum.photos/seed/home-20-c/600/600"], "description": "Wall-Mounted Towel Bar designed for modern homes. Family-friendly with reliable daily performance.", "badge": "New"}, {"id": 21, "name": "Stackable Storage Bin", "category": "Home Storage", "price": 86.3, "oldPrice": 124.82, "rating": 4.9, "stock": 52, "image": "https://picsum.photos/seed/home-21/600/600", "thumbnails": ["https://picsum.photos/seed/home-21-a/600/600", "https://picsum.photos/seed/home-21-b/600/600", "https://picsum.photos/seed/home-21-c/600/600"], "description": "Stackable Storage Bin designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "New"}, {"id": 22, "name": "Underbed Organizer", "category": "Home Storage", "price": 94.82, "oldPrice": 114.57, "rating": 4.3, "stock": 36, "image": "https://picsum.photos/seed/home-22/600/600", "thumbnails": ["https://picsum.photos/seed/home-22-a/600/600", "https://picsum.photos/seed/home-22-b/600/600", "https://picsum.photos/seed/home-22-c/600/600"], "description": "Underbed Organizer designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Hot"}, {"id": 23, "name": "Foldable Closet Box", "category": "Home Storage", "price": 181.29, "oldPrice": 274.71, "rating": 4.6, "stock": 37, "image": "https://picsum.photos/seed/home-23/600/600", "thumbnails": ["https://picsum.photos/seed/home-23-a/600/600", "https://picsum.photos/seed/home-23-b/600/600", "https://picsum.photos/seed/home-23-c/600/600"], "description": "Foldable Closet Box designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Sale"}, {"id": 24, "name": "Shoe Rack Tower", "category": "Home Storage", "price": 92.27, "oldPrice": 138.09, "rating": 3.9, "stock": 14, "image": "https://picsum.photos/seed/home-24/600/600", "thumbnails": ["https://picsum.photos/seed/home-24-a/600/600", "https://picsum.photos/seed/home-24-b/600/600", "https://picsum.photos/seed/home-24-c/600/600"], "description": "Shoe Rack Tower designed for modern homes. Modern minimalist look with reliable daily performance.", "badge": "New"}, {"id": 25, "name": "Kitchen Pantry Basket", "category": "Home Storage", "price": 83.83, "oldPrice": 123.79, "rating": 4.5, "stock": 32, "image": "https://picsum.photos/seed/home-25/600/600", "thumbnails": ["https://picsum.photos/seed/home-25-a/600/600", "https://picsum.photos/seed/home-25-b/600/600", "https://picsum.photos/seed/home-25-c/600/600"], "description": "Kitchen Pantry Basket designed for modern homes. Bestseller choice with reliable daily performance.", "badge": "Hot"}, {"id": 26, "name": "Desk Cable Management Box", "category": "Home Storage", "price": 178.63, "oldPrice": 240.72, "rating": 5.0, "stock": 59, "image": "https://picsum.photos/seed/home-26/600/600", "thumbnails": ["https://picsum.photos/seed/home-26-a/600/600", "https://picsum.photos/seed/home-26-b/600/600", "https://picsum.photos/seed/home-26-c/600/600"], "description": "Desk Cable Management Box designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Sale"}, {"id": 27, "name": "Modular Drawer Divider", "category": "Home Storage", "price": 142.71, "oldPrice": 216.95, "rating": 4.8, "stock": 82, "image": "https://picsum.photos/seed/home-27/600/600", "thumbnails": ["https://picsum.photos/seed/home-27-a/600/600", "https://picsum.photos/seed/home-27-b/600/600", "https://picsum.photos/seed/home-27-c/600/600"], "description": "Modular Drawer Divider designed for modern homes. Durable materials with reliable daily performance.", "badge": "New"}, {"id": 28, "name": "Vacuum Storage Bags", "category": "Home Storage", "price": 160.48, "oldPrice": 179.84, "rating": 4.0, "stock": 47, "image": "https://picsum.photos/seed/home-28/600/600", "thumbnails": ["https://picsum.photos/seed/home-28-a/600/600", "https://picsum.photos/seed/home-28-b/600/600", "https://picsum.photos/seed/home-28-c/600/600"], "description": "Vacuum Storage Bags designed for modern homes. Lightweight and portable with reliable daily performance.", "badge": "Hot"}, {"id": 29, "name": "Woven Storage Basket", "category": "Home Storage", "price": 99.85, "oldPrice": 157.62, "rating": 4.0, "stock": 85, "image": "https://picsum.photos/seed/home-29/600/600", "thumbnails": ["https://picsum.photos/seed/home-29-a/600/600", "https://picsum.photos/seed/home-29-b/600/600", "https://picsum.photos/seed/home-29-c/600/600"], "description": "Woven Storage Basket designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Sale"}, {"id": 30, "name": "Entryway Key Organizer", "category": "Home Storage", "price": 72.5, "oldPrice": 101.44, "rating": 4.9, "stock": 35, "image": "https://picsum.photos/seed/home-30/600/600", "thumbnails": ["https://picsum.photos/seed/home-30-a/600/600", "https://picsum.photos/seed/home-30-b/600/600", "https://picsum.photos/seed/home-30-c/600/600"], "description": "Entryway Key Organizer designed for modern homes. Space-saving design with reliable daily performance.", "badge": "New"}, {"id": 31, "name": "Nordic Accent Chair", "category": "Furniture", "price": 52.56, "oldPrice": 65.67, "rating": 4.3, "stock": 78, "image": "https://picsum.photos/seed/home-31/600/600", "thumbnails": ["https://picsum.photos/seed/home-31-a/600/600", "https://picsum.photos/seed/home-31-b/600/600", "https://picsum.photos/seed/home-31-c/600/600"], "description": "Nordic Accent Chair designed for modern homes. Durable materials with reliable daily performance.", "badge": "New"}, {"id": 32, "name": "Minimal Coffee Table", "category": "Furniture", "price": 152.66, "oldPrice": 241.65, "rating": 4.0, "stock": 47, "image": "https://picsum.photos/seed/home-32/600/600", "thumbnails": ["https://picsum.photos/seed/home-32-a/600/600", "https://picsum.photos/seed/home-32-b/600/600", "https://picsum.photos/seed/home-32-c/600/600"], "description": "Minimal Coffee Table designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Hot"}, {"id": 33, "name": "Wooden Side Table", "category": "Furniture", "price": 15.68, "oldPrice": 23.43, "rating": 4.2, "stock": 31, "image": "https://picsum.photos/seed/home-33/600/600", "thumbnails": ["https://picsum.photos/seed/home-33-a/600/600", "https://picsum.photos/seed/home-33-b/600/600", "https://picsum.photos/seed/home-33-c/600/600"], "description": "Wooden Side Table designed for modern homes. Durable materials with reliable daily performance.", "badge": "Sale"}, {"id": 34, "name": "Convertible Sofa Bed", "category": "Furniture", "price": 80.28, "oldPrice": 99.45, "rating": 4.4, "stock": 47, "image": "https://picsum.photos/seed/home-34/600/600", "thumbnails": ["https://picsum.photos/seed/home-34-a/600/600", "https://picsum.photos/seed/home-34-b/600/600", "https://picsum.photos/seed/home-34-c/600/600"], "description": "Convertible Sofa Bed designed for modern homes. Lightweight and portable with reliable daily performance.", "badge": "New"}, {"id": 35, "name": "Ergonomic Desk Chair", "category": "Furniture", "price": 70.52, "oldPrice": 93.7, "rating": 4.7, "stock": 84, "image": "https://picsum.photos/seed/home-35/600/600", "thumbnails": ["https://picsum.photos/seed/home-35-a/600/600", "https://picsum.photos/seed/home-35-b/600/600", "https://picsum.photos/seed/home-35-c/600/600"], "description": "Ergonomic Desk Chair designed for modern homes. Durable materials with reliable daily performance.", "badge": "Hot"}, {"id": 36, "name": "Open Shelf Bookcase", "category": "Furniture", "price": 72.58, "oldPrice": 91.33, "rating": 4.4, "stock": 51, "image": "https://picsum.photos/seed/home-36/600/600", "thumbnails": ["https://picsum.photos/seed/home-36-a/600/600", "https://picsum.photos/seed/home-36-b/600/600", "https://picsum.photos/seed/home-36-c/600/600"], "description": "Open Shelf Bookcase designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Sale"}, {"id": 37, "name": "Upholstered Ottoman", "category": "Furniture", "price": 95.92, "oldPrice": 114.12, "rating": 4.2, "stock": 87, "image": "https://picsum.photos/seed/home-37/600/600", "thumbnails": ["https://picsum.photos/seed/home-37-a/600/600", "https://picsum.photos/seed/home-37-b/600/600", "https://picsum.photos/seed/home-37-c/600/600"], "description": "Upholstered Ottoman designed for modern homes. Durable materials with reliable daily performance.", "badge": "New"}, {"id": 38, "name": "TV Console Unit", "category": "Furniture", "price": 142.64, "oldPrice": 175.72, "rating": 4.0, "stock": 41, "image": "https://picsum.photos/seed/home-38/600/600", "thumbnails": ["https://picsum.photos/seed/home-38-a/600/600", "https://picsum.photos/seed/home-38-b/600/600", "https://picsum.photos/seed/home-38-c/600/600"], "description": "TV Console Unit designed for modern homes. Space-saving design with reliable daily performance.", "badge": "Hot"}, {"id": 39, "name": "Compact Dining Table", "category": "Furniture", "price": 86.22, "oldPrice": 132.18, "rating": 4.2, "stock": 77, "image": "https://picsum.photos/seed/home-39/600/600", "thumbnails": ["https://picsum.photos/seed/home-39-a/600/600", "https://picsum.photos/seed/home-39-b/600/600", "https://picsum.photos/seed/home-39-c/600/600"], "description": "Compact Dining Table designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Sale"}, {"id": 40, "name": "Bedside Nightstand", "category": "Furniture", "price": 57.61, "oldPrice": 74.65, "rating": 3.9, "stock": 17, "image": "https://picsum.photos/seed/home-40/600/600", "thumbnails": ["https://picsum.photos/seed/home-40-a/600/600", "https://picsum.photos/seed/home-40-b/600/600", "https://picsum.photos/seed/home-40-c/600/600"], "description": "Bedside Nightstand designed for modern homes. Space-saving design with reliable daily performance.", "badge": "New"}, {"id": 41, "name": "Memory Foam Bath Mat", "category": "Floor Mats", "price": 171.82, "oldPrice": 273.75, "rating": 4.3, "stock": 83, "image": "https://picsum.photos/seed/home-41/600/600", "thumbnails": ["https://picsum.photos/seed/home-41-a/600/600", "https://picsum.photos/seed/home-41-b/600/600", "https://picsum.photos/seed/home-41-c/600/600"], "description": "Memory Foam Bath Mat designed for modern homes. Easy to clean with reliable daily performance.", "badge": "New"}, {"id": 42, "name": "Entrance Doormat", "category": "Floor Mats", "price": 88.3, "oldPrice": 100.71, "rating": 4.1, "stock": 75, "image": "https://picsum.photos/seed/home-42/600/600", "thumbnails": ["https://picsum.photos/seed/home-42-a/600/600", "https://picsum.photos/seed/home-42-b/600/600", "https://picsum.photos/seed/home-42-c/600/600"], "description": "Entrance Doormat designed for modern homes. Space-saving design with reliable daily performance.", "badge": "Hot"}, {"id": 43, "name": "Anti-Skid Kitchen Runner", "category": "Floor Mats", "price": 213.33, "oldPrice": 329.11, "rating": 4.8, "stock": 81, "image": "https://picsum.photos/seed/home-43/600/600", "thumbnails": ["https://picsum.photos/seed/home-43-a/600/600", "https://picsum.photos/seed/home-43-b/600/600", "https://picsum.photos/seed/home-43-c/600/600"], "description": "Anti-Skid Kitchen Runner designed for modern homes. Modern minimalist look with reliable daily performance.", "badge": "Sale"}, {"id": 44, "name": "Kids Play Foam Mat", "category": "Floor Mats", "price": 49.92, "oldPrice": 68.04, "rating": 4.3, "stock": 9, "image": "https://picsum.photos/seed/home-44/600/600", "thumbnails": ["https://picsum.photos/seed/home-44-a/600/600", "https://picsum.photos/seed/home-44-b/600/600", "https://picsum.photos/seed/home-44-c/600/600"], "description": "Kids Play Foam Mat designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "New"}, {"id": 45, "name": "Braided Cotton Area Rug", "category": "Floor Mats", "price": 121.75, "oldPrice": 179.18, "rating": 4.6, "stock": 37, "image": "https://picsum.photos/seed/home-45/600/600", "thumbnails": ["https://picsum.photos/seed/home-45-a/600/600", "https://picsum.photos/seed/home-45-b/600/600", "https://picsum.photos/seed/home-45-c/600/600"], "description": "Braided Cotton Area Rug designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "Hot"}, {"id": 46, "name": "Washable Hallway Runner", "category": "Floor Mats", "price": 36.03, "oldPrice": 52.42, "rating": 4.7, "stock": 31, "image": "https://picsum.photos/seed/home-46/600/600", "thumbnails": ["https://picsum.photos/seed/home-46-a/600/600", "https://picsum.photos/seed/home-46-b/600/600", "https://picsum.photos/seed/home-46-c/600/600"], "description": "Washable Hallway Runner designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Sale"}, {"id": 47, "name": "Microfiber Door Mat", "category": "Floor Mats", "price": 30.64, "oldPrice": 48.59, "rating": 4.8, "stock": 36, "image": "https://picsum.photos/seed/home-47/600/600", "thumbnails": ["https://picsum.photos/seed/home-47-a/600/600", "https://picsum.photos/seed/home-47-b/600/600", "https://picsum.photos/seed/home-47-c/600/600"], "description": "Microfiber Door Mat designed for modern homes. Limited edition color with reliable daily performance.", "badge": "New"}, {"id": 48, "name": "Boho Living Room Rug", "category": "Floor Mats", "price": 207.5, "oldPrice": 285.77, "rating": 4.0, "stock": 83, "image": "https://picsum.photos/seed/home-48/600/600", "thumbnails": ["https://picsum.photos/seed/home-48-a/600/600", "https://picsum.photos/seed/home-48-b/600/600", "https://picsum.photos/seed/home-48-c/600/600"], "description": "Boho Living Room Rug designed for modern homes. Premium build quality with reliable daily performance.", "badge": "Hot"}, {"id": 49, "name": "Yoga Comfort Mat", "category": "Floor Mats", "price": 94.86, "oldPrice": 142.36, "rating": 4.7, "stock": 15, "image": "https://picsum.photos/seed/home-49/600/600", "thumbnails": ["https://picsum.photos/seed/home-49-a/600/600", "https://picsum.photos/seed/home-49-b/600/600", "https://picsum.photos/seed/home-49-c/600/600"], "description": "Yoga Comfort Mat designed for modern homes. Premium build quality with reliable daily performance.", "badge": "Sale"}, {"id": 50, "name": "Outdoor Patio Mat", "category": "Floor Mats", "price": 68.59, "oldPrice": 75.5, "rating": 4.5, "stock": 31, "image": "https://picsum.photos/seed/home-50/600/600", "thumbnails": ["https://picsum.photos/seed/home-50-a/600/600", "https://picsum.photos/seed/home-50-b/600/600", "https://picsum.photos/seed/home-50-c/600/600"], "description": "Outdoor Patio Mat designed for modern homes. Durable materials with reliable daily performance.", "badge": "New"}, {"id": 51, "name": "Kids Study Desk", "category": "Kids Essentials", "price": 124.78, "oldPrice": 174.7, "rating": 4.9, "stock": 35, "image": "https://picsum.photos/seed/home-51/600/600", "thumbnails": ["https://picsum.photos/seed/home-51-a/600/600", "https://picsum.photos/seed/home-51-b/600/600", "https://picsum.photos/seed/home-51-c/600/600"], "description": "Kids Study Desk designed for modern homes. Durable materials with reliable daily performance.", "badge": "New"}, {"id": 52, "name": "Cartoon Storage Bin", "category": "Kids Essentials", "price": 111.09, "oldPrice": 141.62, "rating": 4.6, "stock": 30, "image": "https://picsum.photos/seed/home-52/600/600", "thumbnails": ["https://picsum.photos/seed/home-52-a/600/600", "https://picsum.photos/seed/home-52-b/600/600", "https://picsum.photos/seed/home-52-c/600/600"], "description": "Cartoon Storage Bin designed for modern homes. Family-friendly with reliable daily performance.", "badge": "Hot"}, {"id": 53, "name": "Leakproof Snack Box", "category": "Kids Essentials", "price": 81.17, "oldPrice": 117.98, "rating": 4.9, "stock": 14, "image": "https://picsum.photos/seed/home-53/600/600", "thumbnails": ["https://picsum.photos/seed/home-53-a/600/600", "https://picsum.photos/seed/home-53-b/600/600", "https://picsum.photos/seed/home-53-c/600/600"], "description": "Leakproof Snack Box designed for modern homes. Premium build quality with reliable daily performance.", "badge": "Sale"}, {"id": 54, "name": "Soft Plush Cushion", "category": "Kids Essentials", "price": 155.41, "oldPrice": 243.59, "rating": 4.0, "stock": 8, "image": "https://picsum.photos/seed/home-54/600/600", "thumbnails": ["https://picsum.photos/seed/home-54-a/600/600", "https://picsum.photos/seed/home-54-b/600/600", "https://picsum.photos/seed/home-54-c/600/600"], "description": "Soft Plush Cushion designed for modern homes. Limited edition color with reliable daily performance.", "badge": "New"}, {"id": 55, "name": "Learning Activity Board", "category": "Kids Essentials", "price": 79.66, "oldPrice": 98.78, "rating": 4.6, "stock": 73, "image": "https://picsum.photos/seed/home-55/600/600", "thumbnails": ["https://picsum.photos/seed/home-55-a/600/600", "https://picsum.photos/seed/home-55-b/600/600", "https://picsum.photos/seed/home-55-c/600/600"], "description": "Learning Activity Board designed for modern homes. Premium build quality with reliable daily performance.", "badge": "Hot"}, {"id": 56, "name": "Kids Water Sipper", "category": "Kids Essentials", "price": 73.69, "oldPrice": 102.51, "rating": 4.1, "stock": 25, "image": "https://picsum.photos/seed/home-56/600/600", "thumbnails": ["https://picsum.photos/seed/home-56-a/600/600", "https://picsum.photos/seed/home-56-b/600/600", "https://picsum.photos/seed/home-56-c/600/600"], "description": "Kids Water Sipper designed for modern homes. Premium build quality with reliable daily performance.", "badge": "Sale"}, {"id": 57, "name": "Adjustable Reading Lamp", "category": "Kids Essentials", "price": 207.98, "oldPrice": 261.01, "rating": 4.6, "stock": 43, "image": "https://picsum.photos/seed/home-57/600/600", "thumbnails": ["https://picsum.photos/seed/home-57-a/600/600", "https://picsum.photos/seed/home-57-b/600/600", "https://picsum.photos/seed/home-57-c/600/600"], "description": "Adjustable Reading Lamp designed for modern homes. Bestseller choice with reliable daily performance.", "badge": "New"}, {"id": 58, "name": "Travel Booster Seat", "category": "Kids Essentials", "price": 140.51, "oldPrice": 221.53, "rating": 4.0, "stock": 78, "image": "https://picsum.photos/seed/home-58/600/600", "thumbnails": ["https://picsum.photos/seed/home-58-a/600/600", "https://picsum.photos/seed/home-58-b/600/600", "https://picsum.photos/seed/home-58-c/600/600"], "description": "Travel Booster Seat designed for modern homes. Durable materials with reliable daily performance.", "badge": "Hot"}, {"id": 59, "name": "Toy Organizer Shelf", "category": "Kids Essentials", "price": 10.73, "oldPrice": 12.7, "rating": 4.1, "stock": 77, "image": "https://picsum.photos/seed/home-59/600/600", "thumbnails": ["https://picsum.photos/seed/home-59-a/600/600", "https://picsum.photos/seed/home-59-b/600/600", "https://picsum.photos/seed/home-59-c/600/600"], "description": "Toy Organizer Shelf designed for modern homes. Modern minimalist look with reliable daily performance.", "badge": "Sale"}, {"id": 60, "name": "Coloring Kit Set", "category": "Kids Essentials", "price": 203.98, "oldPrice": 318.29, "rating": 4.6, "stock": 27, "image": "https://picsum.photos/seed/home-60/600/600", "thumbnails": ["https://picsum.photos/seed/home-60-a/600/600", "https://picsum.photos/seed/home-60-b/600/600", "https://picsum.photos/seed/home-60-c/600/600"], "description": "Coloring Kit Set designed for modern homes. Eco-conscious materials with reliable daily performance.", "badge": "New"}];

  async function loadProducts() {
    if (state.products.length) return state.products;
    const path = location.pathname.includes('/pages/') ? '../data/products.json' : './data/products.json';
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      state.products = data.products || [];
    } catch (err) {
      console.warn('Using fallback products due to fetch limits.', err);
      state.products = FALLBACK_PRODUCTS;
    }
    return state.products;
  }

  function loadCart() {
    try { return JSON.parse(localStorage.getItem('ai_home_cart') || '[]'); }
    catch { return []; }
  }
  function saveCart() { localStorage.setItem('ai_home_cart', JSON.stringify(state.cart)); updateCartCounter(); }

  function updateCartCounter() {
    const total = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = total);
  }

  function money(v) { return `$${Number(v).toFixed(2)}`; }

  function productCard(p) {
    return `<article class="product-card">
      <a href="${location.pathname.includes('/pages/') ? './product.html' : './pages/product.html'}?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      <div class="product-info">
        <span class="badge">${p.badge}</span>
        <h4>${p.name}</h4>
        <p class="muted">${p.category}</p>
        <div class="price-row"><strong>${money(p.price)}</strong><span class="old">${money(p.oldPrice)}</span></div>
        <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
      </div>
    </article>`;
  }

  function bindAddToCart() {
    document.querySelectorAll('[data-add]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.add);
        const found = state.cart.find(i => i.id === id);
        if (found) found.qty += 1; else state.cart.push({ id, qty: 1 });
        saveCart();
        btn.textContent = 'Added ✓';
        setTimeout(() => btn.textContent = 'Add to Cart', 800);
      };
    });
  }

  async function renderHome() {
    if (!document.body.dataset.page || document.body.dataset.page !== 'home') return;
    const products = await loadProducts();
    const categories = [...new Set(products.map(p => p.category))];
    document.getElementById('categoryGrid').innerHTML = categories.map((c,idx) =>
      `<a class="cat-card" href="./pages/shop.html?category=${encodeURIComponent(c)}"><img src="https://picsum.photos/seed/cat-${idx}/700/500" alt="${c}"><span>${c}</span></a>`
    ).join('');
    document.getElementById('trendingProducts').innerHTML = products.slice(0, 10).map(productCard).join('');
    document.getElementById('bestSellers').innerHTML = products.slice(10, 18).map(productCard).join('');
    bindAddToCart();
  }

  async function renderShop() {
    if (document.body.dataset.page !== 'shop') return;
    const products = await loadProducts();
    const params = new URLSearchParams(location.search);
    const preCategory = params.get('category') || '';
    const categoryEl = document.getElementById('filterCategory');
    const allCategories = [...new Set(products.map(p => p.category))];
    categoryEl.innerHTML = `<option value="">All Categories</option>${allCategories.map(c=>`<option ${preCategory===c?'selected':''}>${c}</option>`).join('')}`;

    const els = {
      grid: document.getElementById('shopGrid'),
      search: document.getElementById('searchInput'),
      category: categoryEl,
      maxPrice: document.getElementById('maxPrice'),
      sort: document.getElementById('sortPrice')
    };
    const apply = () => {
      const term = els.search.value.toLowerCase();
      const cat = els.category.value;
      const max = Number(els.maxPrice.value || 9999);
      let list = products.filter(p => p.name.toLowerCase().includes(term) && (!cat || p.category === cat) && p.price <= max);
      if (els.sort.value === 'asc') list.sort((a,b)=>a.price-b.price);
      if (els.sort.value === 'desc') list.sort((a,b)=>b.price-a.price);
      els.grid.innerHTML = list.map(productCard).join('') || '<p>No products found.</p>';
      bindAddToCart();
    };
    ['input','change'].forEach(evt => {
      els.search.addEventListener(evt, apply);
      els.category.addEventListener(evt, apply);
      els.maxPrice.addEventListener(evt, apply);
      els.sort.addEventListener(evt, apply);
    });
    apply();
  }

  async function renderProduct() {
    if (document.body.dataset.page !== 'product') return;
    const products = await loadProducts();
    const id = Number(new URLSearchParams(location.search).get('id') || 1);
    const p = products.find(x=>x.id===id) || products[0];
    if (!p) return;
    document.getElementById('productDetail').innerHTML = `<div>
      <img id="mainImg" src="${p.image}" alt="${p.name}" class="panel">
      <div class="thumb-row">${p.thumbnails.map(t=>`<img src="${t}" alt="${p.name}">`).join('')}</div>
    </div>
    <div class="panel">
      <span class="badge">${p.badge}</span>
      <h1>${p.name}</h1>
      <p class="muted">${p.category} • ⭐ ${p.rating}</p>
      <h2>${money(p.price)} <span class="old">${money(p.oldPrice)}</span></h2>
      <p>${p.description}</p>
      <label>Quantity</label>
      <input id="qtyInput" type="number" min="1" value="1" style="max-width:110px;">
      <div class="btns"><button class="btn btn-primary" id="addBtn">Add to Cart</button><a class="btn btn-outline" href="./shop.html">Back to Shop</a></div>
    </div>`;
    document.querySelectorAll('.thumb-row img').forEach(img => img.onclick = () => document.getElementById('mainImg').src = img.src);
    document.getElementById('addBtn').onclick = () => {
      const qty = Math.max(1, Number(document.getElementById('qtyInput').value || 1));
      const found = state.cart.find(i => i.id === p.id);
      if (found) found.qty += qty; else state.cart.push({ id: p.id, qty });
      saveCart();
      location.href = './cart.html';
    };
  }

  async function renderCart() {
    if (document.body.dataset.page !== 'cart') return;
    const products = await loadProducts();
    const container = document.getElementById('cartItems');
    const totals = document.getElementById('cartTotals');

    const draw = () => {
      if (!state.cart.length) {
        container.innerHTML = '<div class="panel"><h3>Your cart is empty.</h3><a class="btn btn-primary" href="./shop.html">Go Shopping</a></div>';
        totals.innerHTML = '';
        return;
      }
      container.innerHTML = `<div class="panel">${state.cart.map(item => {
        const p = products.find(x=>x.id===item.id); if (!p) return '';
        return `<div class="cart-item">
          <img src="${p.image}" alt="${p.name}">
          <div><h4>${p.name}</h4><p class="muted">${money(p.price)}</p></div>
          <div>
            <div class="qty-control">
              <button data-dec="${p.id}">-</button>
              <strong>${item.qty}</strong>
              <button data-inc="${p.id}">+</button>
            </div>
            <button class="btn btn-outline" data-rem="${p.id}" style="margin-top:.5rem">Remove</button>
          </div>
        </div>`;
      }).join('')}</div>`;
      const subtotal = state.cart.reduce((sum,item)=>{
        const p = products.find(x=>x.id===item.id); return sum + (p ? p.price * item.qty : 0);
      },0);
      const shipping = subtotal > 50 ? 0 : 8;
      const total = subtotal + shipping;
      totals.innerHTML = `<div class="summary-box"><h3>Order Summary</h3>
      <p>Subtotal: <strong>${money(subtotal)}</strong></p>
      <p>Shipping: <strong>${shipping ? money(shipping) : 'Free'}</strong></p>
      <hr><p>Total: <strong>${money(total)}</strong></p>
      <a class="btn btn-primary" href="./checkout.html">Proceed to Checkout</a>
      </div>`;
      document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.inc),1));
      document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>changeQty(Number(b.dataset.dec),-1));
      document.querySelectorAll('[data-rem]').forEach(b=>b.onclick=()=>removeItem(Number(b.dataset.rem)));
    };
    const changeQty = (id, delta) => {
      const item = state.cart.find(x=>x.id===id); if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.cart = state.cart.filter(x=>x.id!==id);
      saveCart(); draw();
    };
    const removeItem = id => { state.cart = state.cart.filter(x=>x.id!==id); saveCart(); draw(); };
    draw();
  }

  async function renderCheckout() {
    if (document.body.dataset.page !== 'checkout') return;
    const products = await loadProducts();
    const summary = document.getElementById('checkoutSummary');
    const subtotal = state.cart.reduce((sum,item)=>{
      const p = products.find(x=>x.id===item.id); return sum + (p ? p.price * item.qty : 0);
    },0);
    const shipping = subtotal > 50 ? 0 : 8;
    summary.innerHTML = state.cart.map(item => {
      const p = products.find(x=>x.id===item.id); if (!p) return '';
      return `<p>${p.name} x ${item.qty} <strong style="float:right">${money(p.price*item.qty)}</strong></p>`;
    }).join('') + `<hr><p>Shipping <strong style="float:right">${shipping?money(shipping):'Free'}</strong></p><h3>Total <span style="float:right">${money(subtotal+shipping)}</span></h3>`;

    document.getElementById('checkoutForm').onsubmit = (e) => {
      e.preventDefault();
      alert('Order placed successfully! Thank you for shopping with AI Home Store.');
      state.cart = [];
      saveCart();
      location.href = '../index.html';
    };
  }

  function setupMenu() {
    const t = document.getElementById('mobileToggle');
    const m = document.getElementById('mainMenu');
    if (t && m) t.onclick = () => m.classList.toggle('open');
  }

  function setupYear() { document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear()); }

  async function init() {
    setupMenu();
    updateCartCounter();
    setupYear();
    await Promise.all([renderHome(), renderShop(), renderProduct(), renderCart(), renderCheckout()]);
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);
