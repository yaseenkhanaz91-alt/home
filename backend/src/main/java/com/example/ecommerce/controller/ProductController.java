package com.example.ecommerce.controller;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {
    @Autowired private ProductRepository repo;
    @GetMapping public List<Product> getAll() { return repo.findAll(); }
    @PostMapping public Product create(@RequestBody Product p) { return repo.save(p); }
}
