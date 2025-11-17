using Entities;
using Microsoft.Extensions.Logging;
using Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Services
{
    public class CourseService : ICourseService
    {
        private readonly ICourseRepository _repo;
        private readonly ILogger<CourseService> _logger;

        public CourseService(ICourseRepository repo, ILogger<CourseService> logger)
        {
            _repo = repo;
            _logger = logger;
        }

        public async Task<List<Course>> GetAllCoursesAsync()
        {
            return await _repo.GetAllCoursesAsync();
        }

        public async Task<Course> GetCourseByIdAsync(int id)
        {
            return await _repo.GetCourseByIdAsync(id);
        }

        public async Task<Course> CreateCourseAsync(Course course)
        {
            var created = await _repo.AddCourseAsync(course);
            _logger.LogInformation("Course created: {CourseId}", created.CourseId);
            return created;
        }

        public async Task<Course> UpdateCourseAsync(int id, Course course)
        {
            var updated = await _repo.UpdateCourseAsync(id,course);
            _logger.LogInformation("Course updated: {CourseId}", updated.CourseId);
            return updated;
        }

        public async Task<bool> DeleteCourseAsync(int id)
        {
            var result = await _repo.DeleteCourseAsync(id);
            if (result) _logger.LogInformation("Course deleted: {CourseId}", id);
            return result;
        }
    }

}
