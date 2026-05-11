package com.nexus.ecommerce.util;

import java.util.LinkedHashMap;
import java.util.Map;

public class ImageMappingUtil {

    private static final Map<String, String> IMAGE_MAP = new LinkedHashMap<>();

    static {
        // Electronics
        IMAGE_MAP.put("iphone", "/images/iphone.jpg");
        IMAGE_MAP.put("macbook", "/images/macbook.jpg");
        IMAGE_MAP.put("galaxy", "/images/galaxy.jpg");
        IMAGE_MAP.put("headphones", "/images/headphones.jpg");
        IMAGE_MAP.put("laptop", "/images/laptop.jpg");
        IMAGE_MAP.put("tv", "/images/tv.jpg");
        IMAGE_MAP.put("camera", "/images/camera.jpg");
        IMAGE_MAP.put("watch", "/images/watch.jpg");
        IMAGE_MAP.put("speaker", "/images/speaker.jpg");
        
        // Fashion
        IMAGE_MAP.put("jeans", "/images/jeans.jpg");
        IMAGE_MAP.put("sneakers", "/images/sneakers.jpg");
        IMAGE_MAP.put("hoodie", "/images/hoodie.jpg");
        IMAGE_MAP.put("shoes", "/images/shoes.jpg");
        IMAGE_MAP.put("shirt", "/images/shirt.jpg");
        IMAGE_MAP.put("t-shirt", "/images/tshirt.jpg");
        IMAGE_MAP.put("blazer", "/images/blazer.jpg");
        IMAGE_MAP.put("pants", "/images/pants.jpg");
        IMAGE_MAP.put("dress", "/images/dress.jpg");

        // Home
        IMAGE_MAP.put("table", "/images/table.jpg");
        IMAGE_MAP.put("bed", "/images/bed.jpg");
        IMAGE_MAP.put("chair", "/images/chair.jpg");
        IMAGE_MAP.put("cabinet", "/images/cabinet.jpg");
        IMAGE_MAP.put("sofa", "/images/sofa.jpg");
        IMAGE_MAP.put("wardrobe", "/images/wardrobe.jpg");
        
        // Beauty
        IMAGE_MAP.put("foundation", "/images/foundation.jpg");
        IMAGE_MAP.put("mascara", "/images/mascara.jpg");
        IMAGE_MAP.put("shampoo", "/images/shampoo.jpg");
        IMAGE_MAP.put("lotion", "/images/lotion.jpg");
        IMAGE_MAP.put("soap", "/images/soap.jpg");
        IMAGE_MAP.put("cream", "/images/cream.jpg");

        // Food
        IMAGE_MAP.put("coffee", "/images/coffee.jpg");
        IMAGE_MAP.put("tea", "/images/tea.jpg");
        IMAGE_MAP.put("chocolate", "/images/chocolate.jpg");
        IMAGE_MAP.put("chips", "/images/chips.jpg");
        IMAGE_MAP.put("juice", "/images/juice.jpg");

        // Sports
        IMAGE_MAP.put("racket", "/images/racket.jpg");
        IMAGE_MAP.put("football", "/images/football.jpg");
        IMAGE_MAP.put("dumbbell", "/images/dumbbell.jpg");
        IMAGE_MAP.put("treadmill", "/images/treadmill.jpg");

        // Books & Stationery
        IMAGE_MAP.put("book", "/images/book.jpg");
        IMAGE_MAP.put("habits", "/images/book.jpg");
        IMAGE_MAP.put("notebook", "/images/notebook.jpg");
        IMAGE_MAP.put("pen", "/images/pen.jpg");

        // General / Toys / Auto
        IMAGE_MAP.put("lego", "/images/toy.jpg");
        IMAGE_MAP.put("toy", "/images/toy.jpg");
        IMAGE_MAP.put("car", "/images/car.jpg");
        IMAGE_MAP.put("bike", "/images/bike.jpg");
        IMAGE_MAP.put("helmet", "/images/helmet.jpg");
    }

    public static String getImageUrlForProductName(String productName) {
        if (productName == null || productName.trim().isEmpty()) {
            return "/images/default.png";
        }
        
        String lowerCaseName = productName.toLowerCase();
        
        for (Map.Entry<String, String> entry : IMAGE_MAP.entrySet()) {
            if (lowerCaseName.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        
        return "/images/default.png";
    }
}
