using Entities;
using Microsoft.Extensions.Logging;
using Repositories;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Services
{
    public class StudentCourseService : IStudentCourseService
    {
        private readonly IStudentCourseRepository _repository;

        public StudentCourseService(IStudentCourseRepository repository)
        {
            _repository = repository;

        }

        public async Task<List<StudentCourse>> GetAllByStudentIdAsync(int studentId)
        {
            return await _repository.GetAllByStudentIdAsync(studentId);
        }

        public async Task<StudentCourse> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : entity;
        }

        public async Task<StudentCourse> AddAsync(StudentCourse studentCourse)
        {
            var created = await _repository.AddAsync(studentCourse);
            return created;
        }

        public async Task<StudentCourse> UpdateAsync(int id, StudentCourse studentCourse)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null) return null;

            return await _repository.UpdateAsync(existing);

        }

        public async Task<bool> DeleteAsync(int id)
        {
            var existing = await _repository.GetByIdAsync(id);
            if (existing == null) return false;

            await _repository.DeleteAsync(id);
            return true;
        }
    }
}