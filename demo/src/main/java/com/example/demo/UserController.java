
package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:5174")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // REGISTER USER
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    // LOGIN 
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User request) {

        User user = userRepository.findByUserId(request.getUserId());

        if (user != null && user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(user);
        }

        return ResponseEntity.status(401).body("Invalid userId or password");
    }

    
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    @PostMapping("/get-questions")
    public ResponseEntity<?> getQuestions(@RequestBody User request) {

    User user = userRepository.findByUserId(request.getUserId());

    if (user == null) {
        return ResponseEntity.status(404).body("User not found");
    }

    return ResponseEntity.ok(
        List.of(user.getQuestion1(), user.getQuestion2())
    );
}
    @PostMapping("/verify-answers")
    public ResponseEntity<?> verifyAnswers(@RequestBody User request) {

    User user = userRepository.findByUserId(request.getUserId());

    if (user == null) {
        return ResponseEntity.status(404).body("User not found");
    }

    boolean correct =
        user.getAnswer1().equalsIgnoreCase(request.getAnswer1()) &&
        user.getAnswer2().equalsIgnoreCase(request.getAnswer2());

    if (correct) {
        return ResponseEntity.ok(user.getPassword());
    }

    return ResponseEntity.status(401).body("Wrong answers");
}
  @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody User request) {

        User user = userRepository.findByUserId(request.getUserId());

        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        
        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(401).body("Old password is incorrect");
        }
if (request.getPassword().equals(request.getNewPassword())) {
        return ResponseEntity
                .badRequest()
                .body("New password cannot be same as old password");
    }

    

        
        user.setPassword(request.getNewPassword());
        userRepository.save(user);

        return ResponseEntity.ok("Password changed successfully!!!");
    }
}