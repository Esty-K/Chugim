using Entities;

namespace Repositories
{
    public interface IStudentCourseRepository
    {
        Task<StudentCourse> AddAsync(StudentCourse studentCourse);
        Task DeleteAsync(int id);
        Task<List<StudentCourse>> GetAllByStudentIdAsync(int studentId);
        Task<StudentCourse> GetByIdAsync(int id);
        Task<StudentCourse> UpdateAsync(StudentCourse studentCourse);
    }
}