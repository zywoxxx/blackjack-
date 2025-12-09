package com.casino.repository;

import com.casino.model.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
public interface PlayerRepository extends JpaRepository<Player, Long> {
    Player findById(long id);
    // El método save ya está disponible desde JpaRepository, no necesitamos redefinirlo
    
    @Modifying
    @Transactional
    @Query("UPDATE Player p SET p.score = :score WHERE p.id = :id")
    void updateScore(@Param("id") long id, @Param("score") int score);
}