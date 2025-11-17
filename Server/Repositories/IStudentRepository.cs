using Entities;

namespace Repositories
{
    public interface IStudentRepository
    {
        Task AddStudentsAsync(IEnumerable<Student> students);
        Task<List<Student>> GetStudentsByFamilyIdAsync(int familyId);
    }
}