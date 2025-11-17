using Entities;

namespace Services
{
    public interface ICourseService
    {
        Task<Course> CreateCourseAsync(Course course);
        Task<bool> DeleteCourseAsync(int id);
        Task<List<Course>> GetAllCoursesAsync();
        Task<Course> GetCourseByIdAsync(int id);
        Task<Course> UpdateCourseAsync(int id, Course course);
    }
}