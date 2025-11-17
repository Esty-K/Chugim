using Entities;

namespace Repositories
{
    public interface IFamilyRepository
    {
        Task<Family> AddFamilyAsync(Family family);
        Task<List<Family>> GetAllAsync();
    }
}