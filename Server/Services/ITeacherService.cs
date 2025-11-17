using Entities;

namespace Services
{
    public interface ITeacherService
    {
        Task<Teacher> CreateTeacherAsync(Teacher teacher);
        Task<bool> DeleteTeacherAsync(int id);
        Task<List<Teacher>> GetAllTeachersAsync();
        Task<Teacher> GetTeacherByIdAsync(int id);
        Task<Teacher> UpdateTeacherAsync(int id, Teacher teacher);
    }
}