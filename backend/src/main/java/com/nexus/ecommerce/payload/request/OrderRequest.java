package com.nexus.ecommerce.payload.request;

import com.nexus.ecommerce.model.PaymentMethod;
import lombok.Data;

@Data
public class OrderRequest {
    private PaymentMethod paymentMethod;
    private String upiId; // Applicable if paymentMethod is UPI
    private String shippingAddress;
}
