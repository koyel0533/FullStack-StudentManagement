package com.example.service;

import com.example.entity.Student;
import com.example.repository.StudentRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Optional;

@AllArgsConstructor
@Service
public class StudentService {
    private StudentRepository studentRepository;
    public Student saveStudent(Student student)
    {
        return studentRepository.save(student);
    }
    public Page<Student> getStudent(int page, int size, String sortBy, String direction)
    {
        Sort sort=direction.equalsIgnoreCase("desc")?Sort.by(sortBy).descending():Sort.by(sortBy).ascending();
        Pageable pageable= PageRequest.of(page,size,sort);
        return studentRepository.findAll(pageable);
    }
    public Student updateStudent(Long id,Student student)
    {
       Optional<Student> optional=studentRepository.findById(id);
       if(optional.isPresent())
       {
           Student exist=optional.get();
           exist.setName(student.getName());
           exist.setAge(student.getAge());
           exist.setMarks(student.getMarks());
           return studentRepository.save(exist);
       }
       return null;
    }
    public void deleteStudent(Long id)
    {
        studentRepository.deleteById(id);
    }






}
