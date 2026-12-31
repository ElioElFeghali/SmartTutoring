package com.example.tutoring.service;

import com.example.tutoring.entity.Room;
import com.example.tutoring.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Integer id) {
        return roomRepository.findById(id).orElse(null);
    }

    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }

    public Room updateRoom(Integer id, Room updatedRoom) {
        updatedRoom.setRoomID(id);
        return roomRepository.save(updatedRoom);
    }

    public void deleteRoom(Integer id) {
        roomRepository.deleteById(id);
    }
}