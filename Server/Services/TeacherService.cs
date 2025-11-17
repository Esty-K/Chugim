using Entities;
using Microsoft.Extensions.Logging;
using Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Services
{
    public class TeacherService : ITeacherService
    {
        private readonly ITeacherRepository _repo;
        private readonly ILogger<TeacherService> _logger;

        public TeacherService(ITeacherRepository repo, ILogger<TeacherService> logger)
        {
            _repo = repo;
            _logger = logger;
        }

        public async Task<List<Teacher>> GetAllTeachersAsync()
        {
            return await _repo.GetAllTeachersAsync();
        }

        public async Task<Teacher> GetTeacherByIdAsync(int id)
        {
            return await _repo.GetTeacherByIdAsync(id);
        }

        public async Task<Teacher> CreateTeacherAsync(Teacher teacher)
        {
            var created = await _repo.AddTeacherAsync(teacher);
            _logger.LogInformation("teacher created: {teacherId}", created.TeacherId);
            return created;
        }

        public async Task<Teacher> UpdateTeacherAsync(int id, Teacher teacher)
        {
            var updated = await _repo.UpdateTeacherAsync(id, teacher);
            _logger.LogInformation("teacher updated: {teacherId}", updated.TeacherId);
            return updated;
        }

        public async Task<bool> DeleteTeacherAsync(int id)
        {
            var result = await _repo.DeleteTeacherAsync(id);
            if (result) _logger.LogInformation("teacher deleted: {teacherId}", id);
            return result;
        }
    }

}
