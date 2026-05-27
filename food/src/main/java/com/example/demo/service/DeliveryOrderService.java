package com.example.demo.service;

import com.example.demo.model.DeliveryOrder;
import com.example.demo.repository.DeliveryOrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DeliveryOrderService {

    @Autowired
    private DeliveryOrderRepository orderRepository;

    public List<DeliveryOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    public DeliveryOrder getOrderById(Integer id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
    }

    public DeliveryOrder createOrder(DeliveryOrder order) {
        return orderRepository.save(order);
    }

    public DeliveryOrder updateOrder(Integer id, DeliveryOrder orderDetails) {
        DeliveryOrder existingOrder = getOrderById(id);
        
        existingOrder.setCustomerName(orderDetails.getCustomerName());
        existingOrder.setDeliveryAddress(orderDetails.getDeliveryAddress());
        existingOrder.setFoodItem(orderDetails.getFoodItem());
        existingOrder.setQuantity(orderDetails.getQuantity());
        
        return orderRepository.save(existingOrder);
    }

    public void deleteOrder(Integer id) {
        DeliveryOrder existingOrder = getOrderById(id);
        orderRepository.delete(existingOrder);
    }
}