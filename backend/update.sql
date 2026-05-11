UPDATE products SET image_url='https://via.placeholder.com/300?text=iPhone+15+Pro' WHERE name='Apple iPhone 15 Pro';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Galaxy+S24+Ultra' WHERE name='Samsung Galaxy S24 Ultra';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Sony+Headphones' WHERE name='Sony WH-1000XM5 Headphones';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Dell+XPS+13' WHERE name='Dell XPS 13 Laptop';
UPDATE products SET image_url='https://via.placeholder.com/300?text=MacBook+Air' WHERE name='Apple MacBook Air M3';
UPDATE products SET image_url='https://via.placeholder.com/300?text=OLED+TV' WHERE name='LG OLED Smart TV';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Canon+Camera' WHERE name='Canon EOS R50 Camera';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Apple+Watch' WHERE name='Apple Watch Series 9';
UPDATE products SET image_url='https://via.placeholder.com/300?text=JBL+Speaker' WHERE name='JBL Flip 6 Bluetooth Speaker';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Echo+Dot' WHERE name='Amazon Echo Dot (5th Gen)';

UPDATE products SET image_url='https://via.placeholder.com/300?text=Jeans' WHERE name='Levi’s Slim Fit Jeans';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Nike+Shoes' WHERE name='Nike Air Force 1 Sneakers';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Hoodie' WHERE name='Adidas Hoodie Sweatshirt';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Puma+Shoes' WHERE name='Puma Running Shoes';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Casual+Shirt' WHERE name='Zara Casual Shirt';
UPDATE products SET image_url='https://via.placeholder.com/300?text=T-Shirt' WHERE name='H&M Cotton T-Shirt';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Blazer' WHERE name='Allen Solly Formal Blazer';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Formal+Pants' WHERE name='Van Heusen Dress Pants';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Kurta' WHERE name='FabIndia Kurta Set';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Ethnic+Dress' WHERE name='Biba Ethnic Wear Dress';

UPDATE products SET image_url='https://via.placeholder.com/300?text=Study+Table' WHERE name='IKEA Study Table';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Bed' WHERE name='Wooden Queen Size Bed';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Office+Chair' WHERE name='Ergonomic Office Chair';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Kitchen+Cabinet' WHERE name='Modular Kitchen Cabinet';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Sofa' WHERE name='Sofa Set (3+2 Seater)';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Coffee+Table' WHERE name='Coffee Table with Storage';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Wardrobe' WHERE name='Wardrobe with Mirror';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Bookshelf' WHERE name='Wall Mounted Bookshelf';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Dining+Table' WHERE name='Dining Table Set (6 Seater)';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Bean+Bag' WHERE name='Bean Bag Chair';

UPDATE products SET image_url='https://via.placeholder.com/300?text=Foundation' WHERE name='Lakme Foundation';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Mascara' WHERE name='Maybelline Mascara';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Shampoo' WHERE name='L’Oréal Paris Shampoo';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Body+Lotion' WHERE name='Nivea Body Lotion';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Soap' WHERE name='Dove Soap Bar';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Face+Wash' WHERE name='Mamaearth Face Wash';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Cream' WHERE name='Himalaya Herbal Cream';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Serum' WHERE name='Garnier Face Serum';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Hair+Dryer' WHERE name='Philips Hair Dryer';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Straightener' WHERE name='Vega Hair Straightener';

UPDATE products SET image_url='https://via.placeholder.com/300?text=Coffee' WHERE name='Nestlé Nescafé Coffee';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Tea' WHERE name='Tata Tea Gold';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Coke' WHERE name='Coca-Cola Soft Drink';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Pepsi' WHERE name='Pepsi Soft Drink';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Chips' WHERE name='Lay’s Potato Chips';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Chocolate' WHERE name='Cadbury Dairy Milk Chocolate';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Noodles' WHERE name='Maggi Instant Noodles';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Cornflakes' WHERE name='Kellogg’s Cornflakes';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Butter' WHERE name='Amul Butter';
UPDATE products SET image_url='https://via.placeholder.com/300?text=Juice' WHERE name='Tropicana Orange Juice';

-- Ensure no product is left without an image_url
UPDATE products SET image_url='https://via.placeholder.com/300?text=No+Image+Available' WHERE image_url IS NULL OR image_url = '';
