using Entities;

namespace Repositories
{
    public interface ICourseRepository
    {
        Task<Course> AddCourseAsync(Course course);
        Task<bool> DeleteCourseAsync(int id);
        Task<List<Course>> GetAllCoursesAsync();
        Task<Course> GetCourseByIdAsync(int id);
        Task<Course> UpdateCourseAsync(int id,Course course);
    }
}