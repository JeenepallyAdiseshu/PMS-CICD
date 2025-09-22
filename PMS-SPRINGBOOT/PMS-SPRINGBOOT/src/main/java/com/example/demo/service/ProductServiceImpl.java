package com.example.demo.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository repository;

    @Override
    public Product saveProduct(Product product) {
        return repository.save(product);
    }

    @Override
    public List<Product> getAllProducts() {
        return repository.findAll();
    }

    @Override
    public Product getProductById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Product updateProduct(Long id, Product updatedProduct) {
        return repository.findById(id)
            .map(prod -> {
                prod.setProductCode(updatedProduct.getProductCode());
                prod.setName(updatedProduct.getName());
                prod.setDescription(updatedProduct.getDescription());
                prod.setPrice(updatedProduct.getPrice());
                prod.setQuantity(updatedProduct.getQuantity());
                return repository.save(prod);
            })
            .orElse(null); // return null if product not found
    }

    @Override
    public void deleteProduct(Long id) {
        repository.deleteById(id);
    }
}
