package com.example;

import com.psddev.cms.db.Content;
import com.psddev.cms.db.ToolUi;

@ToolUi.Main
public class Enrollment extends Content {

    @Required
    private Student student;

    @Required
    private Course course;

    private String semester;

    private String grade;

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public String getSemester() {
        return semester;
    }

    public void setSemester(String semester) {
        this.semester = semester;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    @Override
    public String getLabel() {
        return (getStudent() != null ? getStudent().getLabel() : "?")
            + " - "
            + (getCourse() != null ? getCourse().getLabel() : "?");
    }
}