using Entities;

namespace Services
{
    public interface IStudentCourseService
    {
        Task<StudentCourse> AddAsync(StudentCourse studentCourse);
        Task<bool> DeleteAsync(int id);
        Task<List<StudentCourse>> GetAllByStudentIdAsync(int studentId);
        Task<StudentCourse> GetByIdAsync(int id);
        Task<StudentCourse> UpdateAsync(int id, StudentCourse studentCourse);
    }
}