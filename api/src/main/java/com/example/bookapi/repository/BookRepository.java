// src/main/java/com/example/bookapi/repository/BookRepository.java
package com.example.bookapi.repository;

import com.example.bookapi.model.Book;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class BookRepository {
    private final List<Book> books = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();

    public List<Book> findAll() {
        return books;
    }

    public Book save(Book book) {
        book.setBookId(counter.incrementAndGet());
        books.add(book);
        return book;
    }
}
