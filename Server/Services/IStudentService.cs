using Entities;

namespace Repositories
{
    public interface IStudentService
    {
        Task<List<Student>> GetStudentsByFamilyIdAsync(int familyId);
    }
}