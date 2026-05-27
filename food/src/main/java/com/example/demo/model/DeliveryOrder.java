package com.example.demo.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "delivery_order")
public class DeliveryOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @NotBlank(message = "Customer name is required and cannot be empty")
    @Column(nullable = false)
    private String customerName;

    @NotBlank(message = "Delivery address is mandatory")
    @Column(nullable = false)
    private String deliveryAddress;

    @NotBlank(message = "You must specify a food item")
    @Column(nullable = false)
    private String foodItem;

    @NotNull(message = "Quantity cannot be null")
    @Column(nullable = false)
    private Integer quantity;

    public DeliveryOrder() {
    }

    public DeliveryOrder(String customerName, String deliveryAddress, String foodItem, Integer quantity) {
        this.customerName = customerName;
        this.deliveryAddress = deliveryAddress;
        this.foodItem = foodItem;
        this.quantity = quantity;
    }

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getDeliveryAddress() { return deliveryAddress; }
    public void setDeliveryAddress(String deliveryAddress) { this.deliveryAddress = deliveryAddress; }

    public String getFoodItem() { return foodItem; }
    public void setFoodItem(String foodItem) { this.foodItem = foodItem; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}