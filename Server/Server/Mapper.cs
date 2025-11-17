using AutoMapper;
using DTO;
using Entities;

namespace MyShop
{
    public class Mapper:Profile
    {
        public Mapper()
        {
            CreateMap<Family, FamilyDTO>().ReverseMap();
            CreateMap<Student, StudentDTO>().ReverseMap();
            CreateMap<Course, CourseDTO>().ReverseMap();
            CreateMap<Course, GetCourseDTO>().ReverseMap();
            CreateMap<StudentCourse, StudentCoursesDTO>().ReverseMap();
            CreateMap<StudentCourse, GetStudentCoursesDTO>().ReverseMap();
            CreateMap<Teacher, TeacherDTO>().ReverseMap();





        }
    }
}
