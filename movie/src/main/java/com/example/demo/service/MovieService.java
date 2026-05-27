package com.example.demo.service;

import com.example.demo.model.Movie;
import com.example.demo.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MovieService {

    @Autowired
    private MovieRepository movieRepository;

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public Movie getMovieById(Integer id) {
        return movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found with id: " + id));
    }

    public Movie createMovie(Movie movie) {
        return movieRepository.save(movie);
    }

    public Movie updateMovie(Integer id, Movie movieDetails) {
        Movie existingMovie = getMovieById(id);
        
        existingMovie.setName(movieDetails.getName());
        existingMovie.setDirector(movieDetails.getDirector()); 
        
        return movieRepository.save(existingMovie);
    }

    public void deleteMovie(Integer id) {
        Movie existingMovie = getMovieById(id);
        movieRepository.delete(existingMovie);
    }
}