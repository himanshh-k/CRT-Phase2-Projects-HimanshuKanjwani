package com.example.demo.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.Objects;

@Entity
@Table(name = "movie")
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", updatable = false, nullable = false)
    private Integer id;

    @Column(name = "moviename", nullable = false, length = 100)
    private String moviename;

    @Column(name = "director", nullable = false, length = 100)
    private String director;


    protected Movie() {
    }

    public Movie(Integer id, String name, String director) {
        this.id = id;
        this.moviename = name;
        this.director = director;
    }

    public Integer getId() {
        return id;
    }

    public String getName() {
        return moviename;
    }
    
    public String getDirector() {
        return director;
    }

    public void setName(String firstName) {
        this.moviename = firstName;
    }
    
    public void setId(Integer id) {
    		this.id = id;
    }
    
    public void setDirector(String director) {
    		this.director = director;
    }

    @Override
    public String toString() {
        return "Movie {" +
                "id =" + id +
                ", Name ='" + moviename + '\'' +
                ", director ='" + director +
                '}';
    }
}