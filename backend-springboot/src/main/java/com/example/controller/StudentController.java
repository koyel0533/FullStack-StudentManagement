package com.example.controller;

import com.example.entity.Student;
import com.example.service.StudentService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@AllArgsConstructor
@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173/")
public class StudentController {
    private StudentService studentService;
    //add Student
    @PostMapping
    public Student addStudent(@RequestBody Student student)
    {
        return studentService.saveStudent(student);
    }
    @GetMapping
    public Page<Student> getStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc")String direction
    )
    {
        return studentService.getStudent(page,size,sortBy,direction);
    }
    @PutMapping("{id}")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student student)
    {
        return studentService.updateStudent(id,student);
    }
    @DeleteMapping("{id}")
    public void deleteStudent(@PathVariable Long id)
    {
        studentService.deleteStudent(id);
    }


}
